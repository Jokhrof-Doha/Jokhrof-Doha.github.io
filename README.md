# Notes on statistics

The source of my blog, [jokhrof-doha.github.io](https://jokhrof-doha.github.io), where I test common ideas from statistics with code. It is written in [Quarto](https://quarto.org) and R.

## Posts

- [Is n = 30 really enough?](https://jokhrof-doha.github.io/posts/is-30-enough/)

## Add a post

1. Make a folder in `posts/`, for example `posts/my-topic/`.
2. Copy `_template/new-post.qmd` into it and name the copy `index.qmd`.
3. Write the post. When it is ready, remove the line `draft: true`.
4. Run `quarto render`, then commit and push. The website is served from `docs/`.
