# jokhrof-doha.github.io

The source of my website, [jokhrof-doha.github.io](https://jokhrof-doha.github.io): my research, projects, CV, photographs and blog. It is written in [Quarto](https://quarto.org) and R.

## Blog posts

On [the blog](https://jokhrof-doha.github.io/blog.html) I test common ideas from statistics with code.

Does the treatment work? A series, from easy to hard:

1. [A drug cuts risk by 31%. 31% of what?](https://jokhrof-doha.github.io/posts/evidence/relative-risk/)
2. [Better in every group, worse overall](https://jokhrof-doha.github.io/posts/evidence/better-in-every-group/)
3. [Why nobody should peek at a clinical trial](https://jokhrof-doha.github.io/posts/evidence/peeking/)
4. [The drug worked in phase II. Will it work in phase III?](https://jokhrof-doha.github.io/posts/evidence/phase-three/)
5. [When adjusting is wrong, and not adjusting is wrong too](https://jokhrof-doha.github.io/posts/evidence/time-varying/)

Other notes:

- [Is n = 30 really enough?](https://jokhrof-doha.github.io/posts/is-30-enough/)

## Add a post

1. Make a folder in `posts/`, for example `posts/my-topic/`.
2. Copy `_template/new-post.qmd` into it and name the copy `index.qmd`.
3. Write the post. When it is ready, remove the line `draft: true`.
4. Run `quarto render`, then commit and push. The website is served from `docs/`.
