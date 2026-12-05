/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AppsPage } from './components/AppsPage';
import { BlogDetailPage } from './components/BlogDetailPage';
import { BlogIndexPage } from './components/BlogIndexPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { PodcastPage } from './components/PodcastPage';
import { WritingDetailPage } from './components/WritingDetailPage';
import { WritingIndexPage } from './components/WritingIndexPage';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'light';
}

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem('sb-theme')) return;
      } catch {
        // ignore storage restrictions
      }
      const next = e.matches ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', e.matches);
      setTheme(next);
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem('sb-theme', next);
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  }, []);

  const navigate = useCallback((rawPath: string) => {
    const nextPath = normalizePath(rawPath);
    if (nextPath !== currentPath) {
      window.history.pushState({}, '', nextPath);
      setCurrentPath(nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/apps') {
      return <AppsPage onNavigate={navigate} />;
    }
    if (currentPath === '/writing') {
      return <WritingIndexPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/writing/')) {
      const slug = currentPath.replace('/writing/', '');
      return <WritingDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/blog') {
      return <BlogIndexPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      return <BlogDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/podcast') {
      return <PodcastPage onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Header
        currentPath={currentPath}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      />
      <div className="flex-1">{renderPage()}</div>
      <Footer onNavigate={navigate} />
    </div>
  );
}
