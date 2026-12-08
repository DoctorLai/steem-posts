---
type: post
author: justyy
permlink: c-const-vs-constexpr
title: 'C++: const vs constexpr'
category: tutorial
tags: [tutorial, programming, cpp, const, constexpr]
created: '2025-05-17T15:21:15Z'
updated: '2025-05-17T15:21:15Z'
url: /tutorial/@justyy/c-const-vs-constexpr
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 0
votes: 113
payout: 21.358
---

<h2>C++ <code>const</code> vs <code>constexpr</code>: What’s the Real Difference?</h2>
Both are used in C++ to define <a href="https://helloacm.com/avoid-magic-string-constants-in-c-using-reflection/" title="Avoid Magic String Constants in C# Using Reflection">constants</a>.

<h3>Why This Matters</h3>

Modern C++ encourages writing immutable, efficient, and expressive code. Two keywords—<code>const</code> and <code>constexpr</code>—sit at the heart of that effort. They look similar, but understanding their distinct guarantees is crucial for clean compile‑time and run‑time behavior.

<h4>High‑Level Comparison</h4>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th><code>const</code></th>
      <th><code>constexpr</code></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Compile‑time constant?</td>
      <td>Maybe</td>
      <td>Always (or fails to compile)</td>
    </tr>
    <tr>
      <td>Runtime OK?</td>
      <td>Yes</td>
      <td>Yes (evaluated at runtime if needed)</td>
    </tr>
    <tr>
      <td>Array/template usage</td>
      <td>Only if truly constant</td>
      <td>Guaranteed</td>
    </tr>
    <tr>
      <td>Functions allowed?</td>
      <td>Only qualifiers on member</td>
      <td>Full functions evaluable at CT</td>
    </tr>
  </tbody>
</table>

<h3>1&nbsp;&nbsp;Declaring Immutable Data</h3>

<h4><code>const</code>: Immutable After Construction</h4>

<pre lang=c>
const int runtimeConst = std::rand(); // const but NOT a compile‑time constant
</pre>

When you merely want to prohibit modification—regardless of when the value is known—<code>const</code> is enough.

<h4><code>constexpr</code>: Must Be Known at Compile Time</h4>

<pre lang=c>
constexpr int arraySize = 10;
int arr[arraySize];           // Always valid
</pre>

If the value must participate in contexts that require a constant expression (array bounds, template parameters, <code>switch</code> labels), choose <code>constexpr</code>.

<h3>2&nbsp;&nbsp;Functions and Methods</h3>

<h4><code>const</code> Member Functions</h4>

<pre lang=c>
class Widget {
public:
    int value() const {/*…*/} // promises not to modify *this
};
</pre>

They protect object state but offer no compile‑time guarantee.

<h4><code>constexpr</code> Functions</h4>

<pre lang=c>
constexpr int square(int n) { return n * n; }

static_assert(square(4) == 16, "computed at compile time");
</pre>

A <code>constexpr</code> function can run during compilation whenever its arguments are constant expressions, yet it still works at run time.

<h3>3&nbsp;&nbsp;Common Pitfalls</h3>

<pre lang=c>
// 1. Compiles: runtimeConst is merely const
const int runtimeConst = std::rand();

// 2. Fails: std::rand() is not constexpr
constexpr int fails = std::rand();
</pre>

Remember: every <code>constexpr</code> variable is implicitly <code>const</code>, but not every <code>const</code> variable is a constant <a href="https://helloacm.com/depth-first-search-algorithm-to-check-if-two-expression-trees-are-equivalent/" title="Depth First Search Algorithm to Check If Two Expression Trees are Equivalent">expression</a>.

<h3>4&nbsp;&nbsp;Guidelines for Choosing</h3>

<ul>
<li>Need guaranteed compile‑time evaluation? Use <code>constexpr</code>.</li>
<li>Need immutability but value might come from a run‑time calculation? Use <code>const</code>.</li>
<li>Prefer <code>constexpr</code> if unsure; the compiler will complain if the initializer isn’t a constant expression.</li>
</ul>

<h3>5&nbsp;&nbsp;Summary Snippet</h3>

<pre lang=c>
constexpr int ctVal = 42; // compile‑time
const int rtVal = std::rand(); // run‑time, still immutable
</pre>

Choosing correctly between <code>const</code> and <code>constexpr</code> unlocks safer, faster, and more expressive C++ code. Default to <code>constexpr</code> for constants you truly want at compile time, and reserve <code>const</code> for values determined during execution.


<h4>C/C++ Programming</h4>
<ul>
<li><a href="https://helloacm.com/const-vs-constexpr-in-c/" title="const vs constexpr in C++">const vs constexpr in C++</a></li>
<li><a href="https://helloacm.com/tutorial-on-c-ranges/" title="Tutorial on C++ Ranges">Tutorial on C++ Ranges</a></li>
<li><a href="https://helloacm.com/tutorial-on-c-smart-pointers/" title="Tutorial on C++ Smart Pointers">Tutorial on C++ Smart Pointers</a></li>
<li><a href="https://helloacm.com/tutorial-on-c-future-async-and-promise/" title="Tutorial on C++ Future, Async and Promise">Tutorial on C++ Future, Async and Promise</a></li>
<li><a href="https://helloacm.com/the-memory-manager-in-c-c-heap-vs-stack/" title="The Memory Manager in C/C++: Heap vs Stack">The Memory Manager in C/C++: Heap vs Stack</a></li>
<li><a href="https://helloacm.com/the-string-memory-comparision-function-memcmp-in-c-c/" title="The String Memory Comparision Function memcmp() in C/C++">The String Memory Comparision Function memcmp() in C/C++</a></li>
<li><a href="https://helloacm.com/modern-c-language-features/" title="Modern C++ Language Features">Modern C++ Language Features</a></li>
<li><a href="https://helloacm.com/comparisions-of-push_back-and-emplace_back-in-c-stdvector/" title="Comparisions of push_back() and emplace_back() in C++ std::vector">Comparisions of push_back() and emplace_back() in C++ std::vector</a></li>
<li><a href="https://helloacm.com/c-coding-reference-is_sorted_until-and-is_sorted/" title="C++ Coding Reference: is_sorted_until() and is_sorted()">C++ Coding Reference: is_sorted_until() and is_sorted()</a></li>
<li><a href="https://helloacm.com/c-coding-reference-iota-setting-incrementing-values-to-arrays-or-vectors/" title="C++ Coding Reference: iota() Setting Incrementing Values to Arrays or Vectors">C++ Coding Reference: iota() Setting Incrementing Values to Arrays or Vectors</a></li>
<li><a href="https://helloacm.com/c-coding-reference-next_permutation-and-prev_permutation/" title="C++ Coding Reference: next_permutation() and prev_permutation()">C++ Coding Reference: next_permutation() and prev_permutation()</a></li>
<li><a href="https://helloacm.com/c-coding-reference-count-and-count_if/" title="C++ Coding Reference: count() and count_if()">C++ Coding Reference: count() and count_if()</a></li>
<li><a href="https://helloacm.com/c-code-reference-stdaccumulate-and-examples/" title="C++ Code Reference: std::accumulate() and Examples">C++ Code Reference: std::accumulate() and Examples</a></li>
<li><a href="https://helloacm.com/c-coding-reference-sort-and-stable_sort/" title="C++ Coding Reference: sort() and stable_sort()">C++ Coding Reference: sort() and stable_sort()</a></li>
<li><a href="https://helloacm.com/the-next-permutation-algorithm-in-c-stdnext_permutation/" title="The Next Permutation Algorithm in C++ std::next_permutation()">The Next Permutation Algorithm in C++ std::next_permutation()</a></li>
</ul>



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
