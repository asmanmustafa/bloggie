// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import App from "./App";
import blog from "./blog";
import Header from "./components/Header";
import About from "./components/About";
import ArticleList from "./components/ArticleList";
import Article from "./components/Article";
import ErrorBoundary from "./components/ErrorBoundary";

afterEach(() => cleanup());

describe("Blog components", () => {
  it("renders the Header with its props", () => {
    render(<Header title="My Test Blog" author="Test Author" />);
    expect(screen.getByText("My Test Blog")).toBeTruthy();
    expect(screen.getByText("Test Author")).toBeTruthy();
  });

  it("renders the About section with its props", () => {
    render(<About author="Test Author" bio="A short biography." />);
    expect(screen.getByText("About Test Author")).toBeTruthy();
    expect(screen.getByText("A short biography.")).toBeTruthy();
  });

  it("renders an Article with its props", () => {
    render(<Article title="Post One" date="Today" content="Post body" />);
    expect(screen.getByText("Post One")).toBeTruthy();
    expect(screen.getByText("Today")).toBeTruthy();
    expect(screen.getByText("Post body")).toBeTruthy();
  });

  it("renders one Article per item passed to ArticleList", () => {
    render(<ArticleList articles={blog.articles} />);
    blog.articles.forEach((article) => {
      expect(screen.getByText(article.title)).toBeTruthy();
    });
  });

  it("renders the whole App from blog.js data", () => {
    render(<App />);
    expect(screen.getByText(blog.title)).toBeTruthy();
    expect(screen.getByText(`About ${blog.author}`)).toBeTruthy();
    expect(screen.getAllByRole("article")).toHaveLength(blog.articles.length);
  });

  it("shows a visible fallback when a component throws", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    function Broken() {
      throw new Error("boom");
    }

    render(
      <ErrorBoundary>
        <Broken />
      </ErrorBoundary>
    );

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("This page could not be rendered.")).toBeTruthy();
    expect(screen.getByText("Reload the notebook")).toBeTruthy();

    consoleError.mockRestore();
  });
});
