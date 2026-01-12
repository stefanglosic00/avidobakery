import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import Navigation from './Navigation';

describe('Navigation Component', () => {
  test('should hide header when navigation link is clicked', () => {
    // Mock scrollY to avoid errors
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });

    render(<Navigation />);

    // Find a navigation link
    const navLink = screen.getByText('Despre Noi');
    expect(navLink).toBeInTheDocument();

    // Check initial state - header should be visible
    const navElement = screen.getByRole('navigation');
    expect(navElement).toHaveClass('visible');

    // Click the navigation link
    fireEvent.click(navLink);

    // After clicking, header should be hidden
    expect(navElement).toHaveClass('hidden');
  });
});