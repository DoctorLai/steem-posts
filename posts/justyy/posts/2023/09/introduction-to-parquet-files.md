---
type: post
author: justyy
permlink: introduction-to-parquet-files
title: Introduction to Parquet Files
category: blog
tags: [blog, parquet, cloud]
created: '2023-09-27T20:26:39Z'
updated: '2023-09-27T20:57:42Z'
url: /blog/@justyy/introduction-to-parquet-files
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 0
votes: 1554
payout: 28.26
---

I have learned the format of Parquet files when I was working for <a href="https://helloacm.com/quick-comparisons-microsoft-azure-v-s-amazon-web-services-aws/" title="Quick Comparisons: Microsoft Azure v.s. Amazon Web Services (AWS)">Amazon Cloud Services</a> (specifically S3). In short, the Parquet Files are column-based or column-oriented formats.

<h3>What is parquet files and why they are useful than the row-based formats?</h3>
Parquet is a columnar storage file format optimized for use with big data processing frameworks like Apache Hadoop, Apache Spark, and others. It was developed in collaboration between Twitter and Cloudera. Being a columnar format, it has some distinct advantages over traditional row-based formats, such as CSV or <a href="https://helloacm.com/node-javascript-async-await-promise-function-to-fetch-json-of-an-api-url/" title="Node/Javascript Async/Await/Promise Function to Fetch JSON of an API URL">JSON</a>:

Compression: Due to the nature of columnar storage, data is more homogenous in each column, which allows for better compression ratios than row-based storage. For example, a column storing age values will only have integers, allowing for efficient compression.

Read Efficiency: For analytical queries where only a subset of columns is required, Parquet can read only the necessary columns from the disk. This is more efficient than reading entire rows and discarding unwanted data, as would be the case with row-based formats.

Schema Evolution: Parquet supports complex nested data structures, and its schema can evolve over time. This means you can add, remove, or modify columns in your dataset without needing to rewrite the entire dataset.

Performance: The combination of efficient compression and reduced I/O by reading only necessary columns can greatly speed up analytical query performance, especially on large <a href="https://helloacm.com/big-data-case-study-tv-usage-and-power-consumption/" title="Big Data Case Study: TV Usage and Power Consumption">datasets</a>.

Compatibility: Parquet is supported by a wide array of data processing tools, including but not limited to Hadoop, Spark, Presto, Hive, Impala, and many others.

Type Support: Parquet supports rich data structures, including standard primitives (integers, floats, strings) and more complex types (lists, maps, structs).

Compression Algorithms: Parquet supports multiple <a href="https://helloacm.com/runlength-compression-algorithm-demonstration-in-python/" title="Runlength Compression Algorithm, Demonstration in Python">compression algorithms</a>, allowing users to choose the best trade-off between compression ratio and decompression speed, depending on their use-case.

Predicate Pushdown: Many processing engines can take advantage of Parquet's columnar nature to push down certain predicates (filters) and only read the necessary data blocks, thus further optimizing query performance.

While Parquet offers these advantages, it's essential to remember that no single file format is the best choice for every scenario. Depending on the use-case, other formats might be more appropriate. For example, for real-time data streaming or when the schema is not well-defined, formats like Avro or JSON might be more suitable.

<h3>An Example of a Parquet File</h3>
To understand the Parquet format better, it's useful to contrast how data might look in a traditional row-based format like <a href="https://helloacm.com/how-to-transform-the-values-in-excel-files-to-a-column-of-values/" title="How to Transform the Values in Excel Files to a Column of Values?">CSV</a> versus how it's stored in a columnar format like Parquet.

Example in CSV (Row-based format):

Let's say you have a small dataset of people's names and their ages:

<pre lang=csv>
Name, Age
John, 25
Jane, 30
Doe, 35
</pre>

In CSV, the data is stored row by row. So when you read the file, you'd read it line by line.

Parquet (Conceptual Representation):

In Parquet, data would be stored column by column:

<pre lang=parquet>
Name:  John, Jane, Doe
Age:   25,   30,   35
</pre>

So, it is like <a href="https://helloacm.com/teaching-kids-programming-algorithm-to-transpose-a-matrix/" title="Teaching Kids Programming – Algorithm to Transpose a Matrix">transposing a Matrix</a> or in this case, transposing a CSV.

This columnar storage means that if you were only interested in querying the "Age" column, you could read just that column's data without touching the "Name" data. This is a simple and small dataset, but you can imagine the efficiency gains when working with billions of rows and many columns.

Actual Parquet files are binary files, so you wouldn't be able to open one in a text editor and view it like you would with CSV. Instead, you'd see binary data optimized for the columnar storage, along with metadata about the schema, compression details, and more.

To work with Parquet files, you'd typically use big data processing tools or libraries that can read and write Parquet, such as Apache Spark, Apache Arrow, pandas (with the appropriate plugins), etc.

If you have a Parquet file and would like to see its contents, tools like parquet-tools can be used to inspect and read the data in a human-readable format.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reblogged to <a href="Introduction to Parquet Files">https://helloacm.com/introduction-to-parquet-files/</a>

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
