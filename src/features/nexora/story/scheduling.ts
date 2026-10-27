/** Pure round-robin scheduler for the scheduler block (static and interactive states). */

/**
 * A program is a string of steps: "c" computes for one tick; "s" is a system
 * call that asks for input/output, runs one tick in kernel mode and then leaves
 * the process waiting for the device.
 */
export type SchedulerProcess = { name: string; program: string };

export type ProcessState = "user" | "kernel" | "ready" | "blocked" | "done";

export type SchedulerEvent =
  | { kind: "run" | "syscall" | "preempt" | "wake" | "exit"; process: number }
  | { kind: "idle" };

export type Tick = {
  /** What each process is doing during this tick, in block order. */
  states: ProcessState[];
  /** Index of the process on the CPU, or null when the CPU is idle. */
  cpu: number | null;
  events: SchedulerEvent[];
};

export type Schedule = {
  ticks: Tick[];
  /** Ticks in which no process could use the CPU. */
  idle: number;
  /** Per process, the tick (from 1) in which it first gets the CPU. */
  firstRun: number[];
  /** Per process, the tick (from 1) in which it finishes. */
  finished: number[];
  /** Ticks the same programs would take one after another, without sharing the CPU. */
  sequential: number;
};

/**
 * Simulates the programs on one CPU, taking turns of `quantum` ticks.
 *
 * Each tick, a free CPU goes to the first process in the ready queue, which
 * runs its next step. At the end of the tick, processes whose device has
 * answered rejoin the queue first (in block order), and then the process whose
 * turn has just run out. A system call always gives up the CPU.
 */
export function schedule(processes: readonly SchedulerProcess[], quantum: number, ioTicks: number): Schedule {
  const next = processes.map(() => 0);
  const waiting = processes.map(() => 0);
  const done = processes.map(() => false);
  let queue = processes.map((_, index) => index);
  let running: number | null = null;
  let used = 0;
  const ticks: Tick[] = [];
  let idle = 0;

  while (done.some((finished) => !finished)) {
    const events: SchedulerEvent[] = [];
    if (running === null && queue.length > 0) {
      [running, ...queue] = queue;
      used = 0;
    }
    const states: ProcessState[] = processes.map((_, index) =>
      done[index] ? "done" : waiting[index] > 0 ? "blocked" : "ready",
    );
    const cpu = running;

    let preempted: number | null = null;
    if (running === null) {
      idle++;
      events.push({ kind: "idle" });
    } else {
      const current: number = running;
      const step = processes[current].program[next[current]++];
      if (step === "s") {
        states[current] = "kernel";
        events.push({ kind: "syscall", process: current });
        // Counted from the next tick, so the device answers after `ioTicks` full ticks.
        waiting[current] = ioTicks + 1;
        running = null;
      } else {
        states[current] = "user";
        used++;
        if (next[current] >= processes[current].program.length) {
          done[current] = true;
          events.push({ kind: "exit", process: current });
          running = null;
        } else {
          events.push({ kind: "run", process: current });
          if (used >= quantum) {
            preempted = current;
            running = null;
          }
        }
      }
    }

    processes.forEach((_, index) => {
      if (waiting[index] === 0) return;
      waiting[index]--;
      if (waiting[index] === 0) {
        queue.push(index);
        events.push({ kind: "wake", process: index });
      }
    });
    if (preempted !== null) {
      if (queue.length === 0) {
        // Nobody else is waiting for the CPU: the process starts a new turn.
        running = preempted;
        used = 0;
      } else {
        queue.push(preempted);
        events.push({ kind: "preempt", process: preempted });
      }
    }

    ticks.push({ states, cpu, events });
  }

  const sequential = processes.reduce(
    (sum, { program }) => sum + [...program].reduce((steps, step) => steps + (step === "s" ? 1 + ioTicks : 1), 0),
    0,
  );
  const tickWhere = (index: number, test: (tick: Tick) => boolean) =>
    ticks.findIndex((tick) => tick.cpu === index && test(tick)) + 1;
  return {
    ticks,
    idle,
    firstRun: processes.map((_, index) => tickWhere(index, () => true)),
    finished: processes.map((_, index) =>
      tickWhere(index, (tick) => tick.events.some((event) => event.kind === "exit" && event.process === index)),
    ),
    sequential,
  };
}
