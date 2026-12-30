"use client"

import {
  BOOKMARK_CATEGORY_PARAMS,
  useBookmarkFilters,
  type BookmarkCategoryParam,
} from "../lib/search-params"

const CATEGORY_LABELS: Record<BookmarkCategoryParam, string> = {
  article: "文章",
  course: "课程",
  book: "书籍",
  reference: "参考",
  "ui-library": "UI 库",
  software: "软件",
}

function FilterTab({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="border-r border-line p-4 font-mono text-[.8125rem]/4 font-medium tracking-wide text-muted-foreground uppercase transition-[color,background-color] ease-out hover:bg-accent-muted aria-pressed:bg-accent-muted aria-pressed:text-foreground"
    >
      {children}
    </button>
  )
}

export function BookmarkFilters() {
  const [filters, setFilters] = useBookmarkFilters()

  return (
    <div className="no-scrollbar scroll-fade-x overflow-x-auto">
      <div
        className="flex w-max items-center pr-2 whitespace-nowrap"
        role="group"
        aria-labelledby="bookmark-category-filter-label"
      >
        <span id="bookmark-category-filter-label" className="sr-only">
          按分类筛选
        </span>

        <FilterTab
          active={filters.category === null}
          onClick={() => setFilters({ category: null })}
        >
          全部
        </FilterTab>

        {BOOKMARK_CATEGORY_PARAMS.map((category) => (
          <FilterTab
            key={category}
            active={filters.category === category}
            onClick={() => setFilters({ category })}
          >
            {CATEGORY_LABELS[category]}
          </FilterTab>
        ))}
      </div>
    </div>
  )
}
