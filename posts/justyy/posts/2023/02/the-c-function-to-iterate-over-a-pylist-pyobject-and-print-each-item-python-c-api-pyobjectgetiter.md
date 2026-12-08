---
type: post
author: justyy
permlink: the-c-function-to-iterate-over-a-pylist-pyobject-and-print-each-item-python-c-api-pyobjectgetiter
title: 'The C Function to Iterate Over a PyList (PyObject) and Print Each Item (Python C API: PyObject_GetIter)'
category: python
tags: [python, programming, c, blog, software-engineering]
created: '2023-02-01T14:01:21Z'
updated: '2023-02-01T14:01:21Z'
url: /python/@justyy/the-c-function-to-iterate-over-a-pylist-pyobject-and-print-each-item-python-c-api-pyobjectgetiter
app: steemit/0.2
format: markdown
children: 2
votes: 125
payout: 29.963
---

We can call Python code in C via the <a href="https://docs.python.org/3/c-api/" rel="noopener nofollow" target="_blank">Python C API</a>. And we want to be able to go over the items for a PyList that is type of PyObject, for example, the following "path" variable is type of PyObject, and we can insert/append item(s) to it via <a href="https://docs.python.org/3/c-api/list.html" rel="noopener nofollow" target="_blank">PyList_Append</a>.

<pre lang=c>
PyObject* path = PySys_GetObject((char*)"path");
PyList_Append(path, PyUnicode_FromString("."));
</pre>

And, we can use the PyObject_GetIter and PyIter_Next method to go over each item and print them. Each element could be dynamic typed such as integer, float numbers, and unicode strings. These can be checked via PyLong_Check, PyFloat_Check and PyUnicode_Check accordingly.

<pre lang=c>
bool printPyList(PyObject* arr) {
  PyObject *iter;
  PyObject *item;
  if ((iter = PyObject_GetIter(arr)) == NULL) {
    printf("List is Empty.\n");
    return false;
  }
  while ((item = PyIter_Next(iter)) != NULL) {
    if (PyLong_Check(item)) {
      long long_item = PyLong_AsLong(item);
      printf("%ld\n", long_item);
    }
    if (PyFloat_Check(item)) {
      float float_item = PyFloat_AsDouble(item);
      printf("%f\n", float_item);
    }
    if (PyUnicode_Check(item)) {
      const char *unicode_item = PyUnicode_AsUTF8(item);
      printf("%s\n", unicode_item);
    }
    Py_DECREF(item);
  }
  Py_DECREF(iter);  
  return true;
}
</pre>

If the list is empty, the above <a href="https://helloacm.com/how-to-map-or-transform-a-vector-in-c-template-function/" title="How to Map or Transform a Vector in C++ (Template Function)?">function</a> will return false. Otherwise, each element will be printed to console line by line and the function returns true.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Blog](https://helloacm.com/the-c-function-to-iterate-over-a-pylist-pyobject-and-print-each-item-python-c-api-pyobject_getiter/)
