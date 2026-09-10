/** @jsxImportSource @builder.io/qwik */

import {
  Resource,
  component$,
  useResource$,
  useSignal,
  useStyles$,
  useTask$,
  type Signal,
} from "@builder.io/qwik";

import styles from "./styles.css?inline";
import { websiteData } from "@/website/config";
import { PagesEnum } from "@/types";
import { categoryNameByPages } from "@/helpers/category-name";

type PropsSearchBox = {
  show: Signal<boolean>;
  category: PagesEnum;
};

type SearchItem = {
  title: string;
  slug: string;

  tags: string[];
};

export const SearchBox = component$<PropsSearchBox>(({ show, category }) => {
  const searchTerm = useSignal("");
  const inputValue = useSignal("");
  const searchBox = useSignal<HTMLDivElement>();

  useTask$(({ track, cleanup }) => {
    track(() => inputValue.value);
    const debouncerTimeout = setTimeout(() => {
      searchTerm.value = inputValue.value;
    }, 1000);

    cleanup(() => clearTimeout(debouncerTimeout));
  });

  const searchResource = useResource$(async ({ track }) => {
    track(() => searchTerm.value);

    const domain = import.meta.env.PROD
      ? websiteData.url
      : "http://localhost:4321";

    const response = await fetch(`${domain}/${category}.json`);
    const data = await response.json();

    const Fuse = (await import("fuse.js")).default;

    const fuse = new Fuse(data.data, {
      threshold: 0.5,
      keys: ["title"],
    });

    const results = fuse.search(searchTerm.value).map((item) => {
      const { title, slug } = item.item as SearchItem;
      return {
        title,
        slug,
      };
    });

    return searchTerm.value !== "" ? results : data.data;
  });

  return (
    <section
      ref={searchBox}
      class="search-box"
      tabIndex={-1}
      onClick$={() => (show.value = false)}
      onKeyUp$={(event) => {
        if (event.key === "Escape") {
          show.value = false;
        }
      }}
    >
      <div class="search-box-content" onClick$={(e) => e.stopPropagation()}>
        <header class="search-box-input-wrapper">
          <input
            type="text"
            bind:value={inputValue}
            placeholder="...type city name"
          />{" "}
          <button onClick$={() => (show.value = false)}>Esc</button>
        </header>

        <div class="search-box-content-links">
          <Resource
            value={searchResource}
            onPending={() => <div>...loading</div>}
            onResolved={(data) => (
              <ul>
                {data.map((item: SearchItem) => (
                  <li key={item.slug}>
                    <a href={item.slug}>{item.title}</a>

                    <hr />
                  </li>
                ))}
              </ul>
            )}
          />
        </div>
      </div>
    </section>
  );
});

export const SearchHomePage = component$(() => {
  const show = useSignal(false);
  const currentCategory = useSignal<PagesEnum>(PagesEnum.Electricians);

  useStyles$(styles);
  return (
    <>
      {show.value && <SearchBox show={show} category={currentCategory.value} />}
      <div class="search-input">
        <button
          class="search-button"
          onClick$={() => (show.value = true)}
          onKeyUp$={(event) => {
            if (event.key === "Escape") {
              show.value = false;
            }
          }}
        >
          <span style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="icon icon-tabler icon-tabler-search"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              stroke-width="1.5"
              stroke="#2c3e50"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
              <path d="M21 21l-6 -6" />
            </svg>
            <strong>
              ¿Busca{" "}
              {categoryNameByPages(currentCategory.value)}{" "}
              aquí?
            </strong>
          </span>
        </button>
        <select
          onInput$={(e) => {
            const targetEl = e.target as HTMLSelectElement;
            currentCategory.value = targetEl.value as PagesEnum;
          }}
          class="search-button-cta"
        >
          {Object.values(PagesEnum).map((category) => (
            <option key={category} value={category}>
              {categoryNameByPages(category)}
            </option>
          ))}
        </select>
      </div>
    </>
  );
});
