# Frontend Mentor - E-commerce product page solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Design and architecture](design-and-architecture)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshot

![](./screenshot-1.png)
![](./screenshot-2.png)
![](./screenshot-3.png)

### Links

- Solution URL: [https://github.com/vibesprint/ecom-prod](https://github.com/vibesprint/ecom-prod)
- Live Site URL: [https://vibesprint.github.io/ecom-prod](https://vibesprint.github.io/ecom-prod)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Sass CSS

### Design and architecture

All the sass is in `sass/` folder and all the components are in `components/` folder inside it. Bird's eye view, there's a .whole-container
which wraps the all the top components, and inside it there are two components, header and product. Now, header and product
have their own children and own styling.

### Continued development

Lots of moving parts in a project of this size. Will have to learn how to manage projects of this size
effectively.

### AI Collaboration

Used Claude to debug, like, why some rule is not taking effect. Sometimes there are typos, other times
there's some other rule somewhere else with some higher specificity or down in the cascade sequence which
overrides the first rule.

## Author

- Github - [https://github.com/vibesprint](https://github.com/vibesprint)
