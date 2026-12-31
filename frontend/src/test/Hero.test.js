import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from '../landing_page/home/Hero';


// Test Suite

describe('Hero Component', () => {
    test('render hero image', () => {
        render(<Hero/>);

        const heroImage = screen.getByAltText("Hero-Images");

        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute('src', 'media/images/homeHero.png');
    });

    test('render Signup button', () => {
        render(<Hero/>);

        const singupButton = screen.getByRole("button", {name:'Sign Up for free'});

        expect(singupButton).toBeInTheDocument();
        expect(singupButton).toHaveClass("btn-primary");
    });
});