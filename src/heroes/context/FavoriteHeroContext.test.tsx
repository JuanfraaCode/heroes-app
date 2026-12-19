import { use } from "react";
import { describe, expect, test } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { FavoriteHeroContext, FavoriteHeroProvider } from "./FavoriteHeroContext";
import type { Hero } from "../types/hero.interface";

const mockHero = {
  id: '1',
  name: 'batman'
} as Hero;

const TestComponent = () => {
  const {favoriteCount, favorites, isFavorite, toggleFavorite} = use(FavoriteHeroContext);

  return(
    <div>
      <div data-testid='favorite-count'>
        {favoriteCount}
      </div>
      <div data-testid='favorite-list'>
        {
          favorites.map(hero => (
            <div key={hero.id} data-testid={`hero-${hero.id}`}>
              {hero.name}
            </div>
          ))
        }
      </div>

      <button data-testid="toggle-favorite" onClick={() => toggleFavorite(mockHero)}>
        Toogle Favorite
      </button>

      <div data-testid="is-favorite">{isFavorite(mockHero).toString()}</div>
    </div>
  );
};

const renderContextTest = () =>{
  return render(
    <FavoriteHeroProvider>
        <TestComponent/>
    </FavoriteHeroProvider>
  );
};

describe('FavoriteHeroContext', () => {
  test('should initialize with default values', () => {
    renderContextTest();

    expect(screen.getByTestId('favorite-count').textContent).toBe('0');
    expect(screen.getByTestId('favorite-list').children.length).toBe(0);
  });

  test('should add h ero to favorites when toggleFavorites is called with new Hero', () =>{
    renderContextTest();
    const button = screen.getByTestId('toggle-favorite');
    
    fireEvent.click(button);

    expect(screen.getByTestId('is-favorite').textContent).toBe('true');
    expect(screen.getByTestId('hero-1').textContent).toBe('batman');
    expect(localStorage.getItem('favorites')).toBe('[{"id":"1","name":"batman"}]');

  });
});