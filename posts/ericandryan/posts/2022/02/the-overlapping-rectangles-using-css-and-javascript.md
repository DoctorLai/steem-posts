---
type: post
author: ericandryan
permlink: the-overlapping-rectangles-using-css-and-javascript
title: The Overlapping Rectangles using CSS and Javascript
category: blog
tags: [blog, programming, html, css]
created: '2022-02-11T22:19:36Z'
updated: '2022-02-11T22:19:36Z'
url: /blog/@ericandryan/the-overlapping-rectangles-using-css-and-javascript
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2019/08/three-rectangles-css-div.jpg
children: 0
votes: 79
payout: 28.797
---

[caption id="attachment_46858" align="alignnone" width="325"]<a href="https://helloacm.com/wp-content/uploads/2019/08/three-rectangles-css-div.jpg"><img src="https://helloacm.com/wp-content/uploads/2019/08/three-rectangles-css-div.jpg" alt="Three Divs in HTML/CSS" width="325" height="255" class="size-full wp-image-46858" /></a> Make three rectangles as shown in the figure. Clicking on any rectangle should alert the name of the rectangle[/caption]

Make three rectangles (Div or Span containers) as shown in the above figure. Clicking on any rectangle should display (using alert is fine) the name of the rectangle.

<h3>Three Rectangles in HTML Div Containers</h3>
The Three rectangles can be represented using HTML Div containers/elements. The outmost rectangle (also the biggest one) wraps the second biggest and so on.

<pre lang=html>
&lt;div id="Div1"&gt;
  &lt;div id="Div2"&gt;
    &lt;div id="Div3"&gt;

    &lt;/div&gt;
  &lt;/div&gt;
&lt;/div&gt;
</pre>

<h3>CSS Styles for the Rectangles</h3>
We can use the <a href="https://helloacm.com/how-to-draw-a-heart-using-css3/">CSS</a> to control how these rectangles look like e.g. the colour, the size etc.

<pre lang=css>
div {
    border-style: solid;
    border-color: grey;    
    cursor: pointer;
    text-align: center;
}

div#Div1 { 
    background-color: lightblue;
    width: 500px;    
    height: 400px;
}

div#Div2 { 
    background-color: orange;
    width: 400px;
    height: 300px;    
    margin: 50px;
}

div#Div3 {
    background-color: transparent;
    width: 300px;
    height: 200px;    
    margin: 50px;
}
</pre>

<h3>Clickable Rectangles in Javascript</h3>
Finally, we can use <a href="https://helloacm.com/the-variable-expansion-algorithm-using-regular-expression-in-javascript/">Javascript</a> to define the clicking behaivor. We can define each Div's onclick event but that is not an elegant solution as there will be duplicate code and you have to manually associate the behavior for each rectangle by ID explicitly.

<pre lang=js>
const divs = document.querySelectorAll("div");
for (let i = 0; i &lt; divs.length; ++ i) {
    divs[i].addEventListener('click', function(i) {
        alert(divs[i].id);
        // avoid fired more than once for overlapping area
        event.stopPropagation();        
    }.bind(this, i));
}
</pre>

The above Javascript will query all the Divs and add event listner (click) to each of them. Remember to call event.stopPropagation to avoid firing multiple events on the overlapping area.

Want to see how the above combines and works together in the JS playground?: https://jsfiddle.net/9mpjegL8/

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted from: [https://helloacm.com/the-overlapping-rectangles-using-css-and-javascript/](https://helloacm.com/the-overlapping-rectangles-using-css-and-javascript/)
