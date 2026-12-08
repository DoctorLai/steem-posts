---
type: post
author: justyy
permlink: tutorial-on-c-smart-pointers
title: Tutorial on C++ Smart Pointers
category: blog
tags: [blog, cpp, programming, smartpointers, coding, cplusplus, tutorial]
created: '2025-05-16T22:11:36Z'
updated: '2025-05-16T22:11:36Z'
url: /blog/@justyy/tutorial-on-c-smart-pointers
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 0
votes: 77
payout: 21.034
---

<h2>Tutorial on Smart Pointers in C++</h2>

Smart pointers in C++ provide automatic and safe memory management. They help avoid <a href="https://helloacm.com/the-memory-manager-in-c-c-heap-vs-stack/" title="The Memory Manager in C/C++ (Heap vs Stack)">memory leaks</a> and dangling pointers by ensuring proper object destruction through RAII (Resource Acquisition Is Initialization).

This tutorial covers the three primary smart pointers in C++:

<ul>
  <li><code>std::unique_ptr</code></li>
  <li><code>std::shared_ptr</code></li>
  <li><code>std::weak_ptr</code></li>
</ul>

<h3>1. std::unique_ptr</h3>

<code>unique_ptr</code> has exclusive ownership. Only one unique <a href="https://helloacm.com/teaching-kids-programming-remove-duplicates-from-sorted-linked-list-two-pointer-algorithm/" title="Teaching Kids Programming – Remove Duplicates from Sorted Linked List (Two Pointer Algorithm)">pointer</a> can own a resource at a time.

<h4>Example: Owning a Simple Object</h4>

```
#include &lt;iostream&gt;
#include &lt;memory&gt;

int main() {
    std::unique_ptr&lt;int&gt; p = std::make_unique&lt;int&gt;(42);
    std::cout &lt;&lt; "Value: " &lt;&lt; *p &lt;&lt; "\n";

    // Transfer ownership
    std::unique_ptr&lt;int&gt; q = std::move(p);
    if (!p) std::cout &lt;&lt; "p is now null\n";
    std::cout &lt;&lt; "q points to: " &lt;&lt; *q &lt;&lt; "\n";
}
```

<h4>Example: Building a Linked List</h4>

```
struct Node {
    int val;
    std::unique_ptr&lt;Node&gt; next;
    Node(int v) : val(v), next(nullptr) {}
};

void printList(const std::unique_ptr&lt;Node&gt;&amp; head) {
    const Node* curr = head.get();
    while (curr) {
        std::cout &lt;&lt; curr-&gt;val &lt;&lt; " ";
        curr = curr-&gt;next.get();
    }
    std::cout &lt;&lt; "\n";
}

int main() {
    auto head = std::make_unique&lt;Node&gt;(1);
    head-&gt;next = std::make_unique&lt;Node&gt;(2);
    head-&gt;next-&gt;next = std::make_unique&lt;Node&gt;(3);

    printList(head);
}
```

<h3>2. std::shared_ptr</h3>

<code>shared_ptr</code> allows multiple owners of a resource. It maintains a reference count and deletes the object when the last reference is gone.

<h4>Example: Shared Ownership</h4>

```
#include &lt;iostream&gt;
#include &lt;memory&gt;

int main() {
    std::shared_ptr&lt;int&gt; a = std::make_shared&lt;int&gt;(100);
    std::shared_ptr&lt;int&gt; b = a;

    std::cout &lt;&lt; "a use count: " &lt;&lt; a.use_count() &lt;&lt; "\n";
    std::cout &lt;&lt; "b use count: " &lt;&lt; b.use_count() &lt;&lt; "\n";
    std::cout &lt;&lt; "*b = " &lt;&lt; *b &lt;&lt; "\n";
}
```

<h4>Example: Shared Linked List</h4>

```
struct Node {
    int val;
    std::shared_ptr&lt;Node&gt; next;
    Node(int v) : val(v), next(nullptr) {}
};
```

<h3>3. std::weak_ptr</h3>

<code>weak_ptr</code> is a non-owning reference to an object managed by <code>shared_ptr</code>. It is used to prevent <a href="https://helloacm.com/teaching-kids-programming-algorithms-to-count-houses-in-a-circular-street-with-restrictions-at-least-one-door-open/" title="Teaching Kids Programming – Algorithms to Count Houses in a Circular Street (with Restrictions – at least one door open)">circular</a> references that lead to memory leaks.

<h4>Example: Breaking a Circular Reference</h4>

```
#include &lt;iostream&gt;
#include &lt;memory&gt;

struct B;

struct A {
    std::shared_ptr&lt;B&gt; b_ptr;
    ~A() { std::cout &lt;&lt; "A destroyed\n"; }
};

struct B {
    std::weak_ptr&lt;A&gt; a_ptr;
    ~B() { std::cout &lt;&lt; "B destroyed\n"; }
};

int main() {
    auto a = std::make_shared&lt;A&gt;();
    auto b = std::make_shared&lt;B&gt;();
    a-&gt;b_ptr = b;
    b-&gt;a_ptr = a;
}
```

<h3>Is There a make_weak?</h3>

No, there is no <code>std::make_weak</code>. This is because <code>weak_ptr</code> does not own memory and must point to an existing <code>shared_ptr</code>.

<h4>How to Create a weak_ptr</h4>

```
#include &lt;iostream&gt;
#include &lt;memory&gt;

int main() {
    std::shared_ptr&lt;int&gt; sp = std::make_shared&lt;int&gt;(42);
    std::weak_ptr&lt;int&gt; wp = sp;

    if (auto locked = wp.lock()) {
        std::cout &lt;&lt; "Value: " &lt;&lt; *locked &lt;&lt; "\n";
    } else {
        std::cout &lt;&lt; "Object no longer exists\n";
    }
}
```

<h3>Summary</h3>

<table>
  <thead>
    <tr>
      <th>Smart Pointer</th>
      <th>Ownership</th>
      <th>Thread Safe Ref Counting</th>
      <th>Use Case</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>unique_ptr</code></td>
      <td>Exclusive</td>
      <td>N/A</td>
      <td>Fast, safe, sole ownership</td>
    </tr>
    <tr>
      <td><code>shared_ptr</code></td>
      <td>Shared</td>
      <td>Yes</td>
      <td>Shared ownership</td>
    </tr>
    <tr>
      <td><code>weak_ptr</code></td>
      <td>None</td>
      <td>N/A</td>
      <td>Break circular refs in shared_ptr</td>
    </tr>
  </tbody>
</table>


Reposted to <a href="https://helloacm.com/tutorial-on-c-smart-pointers/">Blog</a>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --
![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
- You can swap the STEEM/SBD to SOL Solana via [steem2sol](https://steemyy.com/steem2sol.php)!
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
