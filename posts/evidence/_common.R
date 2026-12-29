# Shared look for the charts in this series
library(ggplot2)
bg <- "#0f1a2b"; ink <- "#eef3fa"; mut <- "#a3b3c9"; grid <- "#24344d"; blue <- "#338ced"; orange <- "#e76624"
theme_blog <- theme_minimal(base_size = 13) + theme(
  plot.background = element_rect(fill = bg, colour = NA), panel.background = element_rect(fill = bg, colour = NA),
  panel.grid.minor = element_blank(), panel.grid.major.x = element_blank(), panel.grid.major.y = element_line(colour = grid),
  text = element_text(colour = ink), axis.text = element_text(colour = mut), axis.title = element_text(colour = mut),
  strip.text = element_text(colour = ink, face = "bold", hjust = 0), legend.position = "top", legend.justification = "left",
  legend.title = element_blank(), legend.text = element_text(colour = ink), plot.margin = margin(16, 20, 12, 14))
knitr::opts_chunk$set(dev = "ragg_png", dev.args = list(bg = bg), dpi = 200, fig.width = 7.4, fig.height = 4.2)
pct <- function(x, d = 1) paste0(formatC(100 * x, format = "f", digits = d), "%")
num <- function(x, d = 2) sub("^-", "\u2212", formatC(x, format = "f", digits = d))
save_thumb <- function(p) ggsave("thumbnail.png", p, device = ragg::agg_png, width = 5.4, height = 3.2, dpi = 160, bg = bg)
