---
title: "Rethinking Scalability: A Guide to Java Virtual Threads"
date: 2026-04-06
cover: /images/posts/virtual-threads-cover.png
thumb: /images/posts/virtual-threads-thumb.png
summary: "Scalability isn't about tools, it's about how systems behave under load. Little's Law, thread pools, reactive programming, and why virtual threads change the trade-offs."
---

Today, when we talk about scalability, it’s very common to start by thinking about modern technologies like Kubernetes, Docker, and various cloud-native tools and architectures.

But that’s not really where scalability begins.

At its core, scalability is not about tools — it’s about how systems behave under load. And in many cases, that behaviour can be traced back to a simple but powerful idea known as Little’s Law.

Little’s Law states that:

> “The long-term average number of customers (L) in a stable system is equal to the average arrival rate (λ) multiplied by the average time (W) each customer spends in the system.”

Expressed algebraically:

```text
L = λW
```

This relationship, although looks simple at first glance, shows up everywhere! From network systems to databases to backend services handling user requests, Little’s law can come very handy.

Understanding the law means it stops being about adding more infrastructure, and starts becoming about understanding the relationship between concurrency, latency, and throughput.

Now let’s bring this closer to home.

If you’re building backend systems, you can reinterpret Little’s Law in a very practical way.

- **L** (number of customers in the system) → the number of concurrent requests your system is handling
- **λ** (arrival rate) → how many requests are coming in per second (throughput)
- **W** (time spent in the system) → how long each request takes to complete (latency)

In a typical backend system, L maps directly to concurrency.

So how is concurrency usually implemented in real systems?

Threads.

Each incoming request is usually handled by a thread. So if your system is processing 200 requests at the same time, you likely have around 200 threads actively doing work (or waiting to do work).

That means we can rewrite Little’s Law in a way that feels more familiar:

```text
Concurrency (Threads) = Throughput × Latency
```

Or rearranged:

```text
Throughput = Threads / Latency
```

<!-- TODO: this was an image on Medium (the rearranged formula). Replace the block above with the original image if you prefer. -->

This is where things start to get interesting.

To achieve higher throughput, we have two options:

1. Increase the number of threads
2. Reduce latency

In practice, reducing latency is often difficult. It’s usually outside your control — you’re waiting on a database, a network call, or an external API.

Which leaves us with the first option:

**Increase the number of threads.**

And that brings us to a critical question:

**How many threads can you actually afford to create?**

## The Traditional Model of Concurrency

To answer the preceding question, we need to look at how concurrency has traditionally been implemented.

In most systems, and especially in Java, concurrency is represented using threads.

A thread is essentially a unit of execution. When a request comes in, a thread is assigned to handle it. That thread is responsible for everything: processing logic, making database calls, waiting on network responses, and eventually returning a result.

But there’s an important detail that’s easy to miss:

**Threads are not cheap.**

In traditional systems, threads are tightly coupled to the operating system. Each thread you create is backed by an OS-level thread, which comes with real overhead:

- Memory (each thread has its own stack)
- CPU cost for scheduling
- Context switching between threads

This means threads don’t scale infinitely. In fact, they hit limits much sooner than most people expect.

## Back to Little’s Law

We already established that increasing threads is one way to increase throughput.

But now we can see the problem more clearly: threads are expensive. You can’t just increase them indefinitely. Doing so in real systems leads to a bottleneck.

You might want to handle 10,000 concurrent requests…

But you can’t create 10,000 threads safely.

- You run out of memory
- The system spends more time switching between threads than doing useful work
- Performance starts degrading instead of improving

So instead of scaling smoothly, the system hits a wall.

## How We Tried to Control the ‘Problem’ (Thread Pools)

Once it became clear that threads are expensive, the next logical step was not to eliminate them, but to control them.

This might seem like a deviation from our main goal of increasing throughput, but it addressed a serious issue. At this point, we had already hit a brick wall.

Instead of creating a new thread for every request, we create a fixed number of threads and reuse them:

```java
ExecutorService pool = Executors.newFixedThreadPool(100);
```

Now, instead of 10,000 threads, we have:

- 100 threads doing the work
- 9,900 tasks waiting in a queue

This solves a very real problem:

- It prevents the system from running out of memory
- It reduces excessive context switching
- It gives us predictable resource usage

In other words, thread pools brought stability.

Oops, we went from scalability to stability. Seems like someone needs to get their priority straight! 😄

But then again, what is the point of a highly scalable system if it isn’t stable?

Consequently, we now have an obvious tradeoff.

We’ve effectively capped concurrency.

That means throughput is now bounded.

Even if your system receives more requests, it cannot process them faster. It can only queue them.

Thread pools introduce a new set of problems:

### 1. Tuning is guesswork

How many threads should you use?

- Too few → underutilisation
- Too many → contention and overhead

There’s no universal answer. It depends on:

- Hardware
- Workload
- Latency characteristics

### 2. Blocking wastes threads

If a thread is waiting on I/O:

```java
Thread.sleep(500);
```

That thread is doing nothing — but still occupies a slot in the pool.

So even though your system could handle more work, it can’t — because all threads are blocked.

### 3. Contention and coordination overhead

As the number of threads grows:

- They compete for shared resources
- CPU caches get invalidated more often
- Synchronization becomes more expensive

More threads in the pool doesn’t always mean more throughput.

### The Result…

Thread pools didn’t solve the scalability problem.

They just contained it.

We avoided crashing the system — but we also limited how far it could scale.

So naturally, the next question became:

**What if we avoid blocking altogether?**

## How We Tried to Avoid the ‘Problem’ (Reactive Programming)

One issue that stood out with thread pools is that threads spend a lot of time waiting (blocking), effectively doing nothing.

If we could eliminate blocking entirely, those threads could pick up other tasks, which could potentially increasing throughput.

So the next idea was simple:

**Don’t block threads.**

This led to the rise of asynchronous and reactive programming models.

Instead of writing code like this:

```java
User user = fetchUser();
Order order = fetchOrder(user);
```

We started writing:

```java
CompletableFuture.supplyAsync(() -> fetchUser())
    .thenCompose(user -> fetchOrder(user));
```

Or using full reactive frameworks.

In reactive systems:

- Threads are never blocked
- Work is broken into small, non-blocking steps
- Threads are reused efficiently

This allows a small number of threads to handle a large number of requests.

From a scalability perspective, this works!

But something else happens.

### The Tradeoff…

Code becomes:

- Harder to read
- Harder to debug
- Harder to reason about

Simple logic turns into chains of callbacks.

Error handling becomes non-trivial.

And the mental model shifts from:

> “Do this, then do that”

to:

> “When this completes, trigger that, unless something else fails”

Reactive programming solves the thread problem, but at the same time introduces a complexity problem.

Developers now have to think about:

- Event loops
- Backpressure
- Scheduling
- Callback chains

In many cases, the code becomes harder to maintain than the problem it was trying to solve.

I’ll admit, there have been a lot of actions and consequences so far. Let’s map out where we are and what we’ve learned.

## Where are we?

We started with simple blocking code.

Then:

- Threads didn’t scale → we added thread pools
- Thread pools blocked → we avoided blocking
- Avoiding blocking → made code complex

At this point, we had scalability…

But we lost simplicity.

So the real question became:

**Can we get both?**

## Rethinking the ‘Problem’ (Virtual Threads)

This is where virtual threads change everything.

Instead of controlling threads or avoiding them, virtual threads take a different approach:

**What if threads were cheap enough that we didn’t need to worry about them?**

Virtual threads, introduced through Project Loom, are lightweight threads managed by the JVM rather than the operating system.

In traditional systems:

**1 Java thread = 1 OS thread**

With virtual threads:

**Many virtual threads run on a small number of OS threads**

These underlying OS threads are often referred to as carrier threads, and they are typically managed by a `ForkJoinPool`.

The real breakthrough is how virtual threads handle blocking.

When a virtual thread encounters a blocking operation:

```java
Thread.sleep(500);
```

It doesn’t block the carrier thread.

Instead:

- The virtual thread is paused
- The carrier thread is released
- Another virtual thread is scheduled

So blocking becomes cheap again.

### Back to Little’s Law (Again)

Now revisiting:

```text
Throughput = Threads / Latency
```

With virtual threads:

- Threads are no longer the limiting factor
- You can create thousands (even millions) of them

So instead of capping concurrency:

**You can scale it to match your workload**

Without:

- Thread pool tuning
- Async complexity
- Callback-heavy code

### And the Best Part?

You don’t need a new programming model.

You can write:

```java
var executor = Executors.newVirtualThreadPerTaskExecutor();
executor.submit(() -> {
    Thread.sleep(500);
});
```

Same style.

Different scalability.

Virtual threads change how we think about concurrency.

We no longer need to:

- Limit threads aggressively
- Avoid blocking at all costs
- Rewrite everything in reactive style

Instead, we can go back to writing simple, synchronous code — without sacrificing scalability.

And from a developer’s perspective, that’s a pretty big deal!

To really understand virtual threads, we need to look briefly under the hood.

### 1. Carrier Threads and Scheduling

As stated earlier, Virtual threads don’t run directly on the OS.

Instead:

- They are scheduled onto a small pool of carrier threads
- These carrier threads are real OS threads

By default, Java uses a `ForkJoinPool` as the scheduler.

This pool:

- Maintains a limited number of OS threads
- Employs work-stealing algorithm: all threads in the pool attempt to find and execute tasks submitted to the pool and/or created by other active tasks, efficiently distributes work across CPU cores

### 2. Mounting and Unmounting

When a virtual thread runs:

- It is mounted onto a carrier thread
- It executes normally

When it hits a blocking operation:

- The JVM unmounts it
- Saves its state (stack, locals, etc.)
- Frees the carrier thread

Later:

- The virtual thread is resumed
- Mounted again onto any available carrier thread

This is extremely lightweight compared to OS thread context switching.

Under the hood, virtual threads are powered by a concept called continuations.

Think of it as:

> “Pause (yield) here, and resume later from exactly this point”

The JVM captures the execution state of the thread and restores it when needed.

This is what makes it possible to:

- Pause millions of threads
- Resume them efficiently
- Avoid blocking OS resources

## The Power (and Responsibility) and Virtual Threads

At this point, virtual threads might feel like a silver bullet.

Cheap threads. Massive concurrency. Simple code.

But like most powerful abstractions, they come with important tradeoffs and nuances.

### 1. They Don’t Make Your Code Faster

This is the first thing to understand.

Virtual threads improve throughput, not raw execution speed.

If your task is CPU-bound or requires heavy computation, then virtual threads won’t help.

Why?

Because the bottleneck is the CPU — not threads.

Even if you create 1 million virtual threads, they still compete for the same limited number of CPU cores.

Virtual threads shine when your program spends time waiting, not computing.

### 2. Blocking Is Cheap… But Not Always

Virtual threads make blocking cheap — but there are exceptions.

If you write:

```java
synchronized (lock) {
    Thread.sleep(1000);
}
```

You may run into something called pinning.

Pinning occurs when a virtual thread enters certain constructs (like `synchronized` blocks or native calls), and it can no longer be unmounted from its carrier thread.

That means:

- The carrier thread is blocked
- Other virtual threads cannot use it
- You’re back to the same problem virtual threads were meant to solve.

## When You Should Use Virtual Threads

Virtual threads are a perfect fit for:

- Web servers handling many requests
- Database-heavy applications
- Services making multiple network calls
- Data scraping and aggregation systems

In short:

**Any workload that spends time waiting on I/O**

## What This Means Going Forward

Virtual threads are not just a new feature. They represent a shift in how Java approaches concurrency.

They bring us closer to:

- Simpler code
- More predictable scalability
- Fewer tradeoffs between readability and performance

And importantly:

**They allow developers to stop fighting the runtime and start focusing on the problem.**

## In Conclusion…

For years, we tried to scale by working around threads.

We introduced thread pools to control them.
We adopted reactive programming to avoid them.

But both approaches came with tradeoffs.

Virtual threads take a different path.

They don’t try to limit threads.
They don’t try to eliminate blocking.

Instead, they make threads cheap enough that we can finally use them the way they were always meant to be used.

Simple. Direct. Scalable.

And that changes everything.

## What’s Next?

This article focused on the why and the mental model behind virtual threads.

In the next articles, we’ll go deeper into the technical side:

- How the `ForkJoinPool` scheduler works in detail
- How virtual threads are scheduled and managed internally
- Real-world benchmarks comparing virtual threads vs thread pools
- Performance pitfalls and tuning considerations

If you’ve made it this far, you already understand the most important part:

**Concurrency is not about threads.**

It’s about how efficiently you can represent and manage waiting work.

And virtual threads finally give us the right tool for that.
