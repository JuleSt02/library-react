import { useState } from "react";
import { BooksPage } from "./features/books/books-page.tsx";
import { Routes, Route } from "react-router";
import { HomePage } from "./features/home/homepage.tsx";
import { BookDetailPage } from "./features/books/book-detail-page.tsx";
import { NewBookPage } from "./features/books/book-form-page.tsx";
import { BookEditPage } from "./features/books/book-edit-page.tsx";
import { RegisterPage } from "./features/users/register-page.tsx";
import { LoginPage } from "./features/users/login-page.tsx";
import { AppNav } from "./features/books/components/app-nav/app-navbar.tsx";
import { ProtectedRoute } from "./protected-routes.tsx";

import "./App.css";

export const App = () => {
  return (
    <>
      <AppNav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetailPage />} />

        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/auth/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/books/new" element={<NewBookPage />} />
          <Route path="/books/:id/edit" element={<BookEditPage />} />
        </Route>
      </Routes>
    </>
  );
};
