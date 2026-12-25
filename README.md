# Style Rules

## Widget

### Layout

There are 2 possible horizontal layouts:

```text
*-------------------------------------*
|									  |
|	img						content	  |
|									  |
|									  |
|									  |
*-------------------------------------*
```

```text
*-------------------------------------*
|									  |
|	content						img	  |
|									  |
|									  |
|									  |
*-------------------------------------*
```

**content** must be flexed.
**img** must be responsive.

There are 2 possible vertical layouts:

```text
*--------------*
|			   |
|	img		   |
|			   |
|			   |
|			   |
|			   |
|			   |
|	content	   |
|			   |
*--------------*
```

```text
*--------------*
|			   |
|	content	   |
|			   |
|			   |
|			   |
|			   |
|			   |
|	img		   |
|			   |
*--------------*
```

**widget** elements must be centered

### Template Code

```html
<section id="" class="widget">
	<a href="" class="img-container">
		<img src="images/" />
	</a>
	<div class="content">
		<div class="content-flex">
			<h2>Header</h2>
			<p>cont</p>
			<ul>
				<li></li>
			</ul>
		</div>
		<div class="link-container">
			<a class="link link-github" href="">Github</a>
			<a class="link link-demo" href="">Demo</a>
		</div>
	</div>
</section>
```
