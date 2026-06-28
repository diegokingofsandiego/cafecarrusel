import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type MenuItem = {
  name: string
  price: string
  outOfStock?: boolean
}

type Subcategory = {
  title: string
  note?: string
  items: MenuItem[]
}

type TabData = {
  id: string
  label: string
  shortLabel: string
  subcategories: Subcategory[]
}

const MENU_TABS: TabData[] = [
  // ── TAB 1: DRINKS ────────────────────────────────────────────
  {
    id: 'drinks',
    label: 'Drinks',
    shortLabel: 'Drinks',
    subcategories: [
      {
        title: 'Coffee & Hot Drinks',
        items: [
          { name: 'Americano',                  price: '$4.00' },
          { name: 'Cafe De Olla',               price: '$8.00' },
          { name: 'Cortado',                    price: '$4.00' },
          { name: 'Drip Coffee',                price: '$5.00' },
          { name: 'Espresso',                   price: '$8.00' },
          { name: 'Hot Chocolate',              price: '$7.00' },
          { name: 'Hot Tea',                    price: '$5.00' },
          { name: 'Latte',                      price: '$8.00' },
          { name: 'London Fog',                 price: '$6.00' },
          { name: 'Pink Drama (Pink Coffee)',   price: '$8.00' },
        ],
      },
      {
        title: 'Iced Lattes',
        items: [
          { name: 'Horchata Iced Latte',            price: '$8.00' },
          { name: 'Strawberry Horchata Iced Latte', price: '$8.00' },
          { name: 'Raspberry Mocha Truffle',        price: '$8.00' },
          { name: 'Smores Iced Latte',              price: '$8.00' },
          { name: 'Lavender Blueberry Iced Latte',  price: '$8.00' },
          { name: 'Choco-Banana Iced Latte',        price: '$8.00' },
        ],
      },
      {
        title: 'Matcha',
        items: [
          { name: 'Traditional Matcha',  price: '$7.00' },
          { name: 'Strawberry Matcha',   price: '$8.00' },
          { name: 'Blueberry Matcha',    price: '$8.00' },
        ],
      },
      {
        title: 'Milkshakes',
        items: [
          { name: 'Blush Ride (Strawberry)',   price: '$11.00' },
          { name: 'Midnight Ride (Chocolate)', price: '$11.00' },
          { name: 'Golden Ride (Vanilla)',     price: '$11.00' },
        ],
      },
      {
        title: 'Al Natural — Fresh Pressed Juices',
        items: [
          { name: 'El Vampiro (Beet, Carrot, Orange)', price: '$10.00', outOfStock: true },
          { name: 'Green Juice',                       price: '$10.00', outOfStock: true },
          { name: 'Fresh Orange Juice',                price: '$8.00' },
        ],
      },
      {
        title: 'Licuados / Smoothies',
        items: [
          { name: 'Choco-milk', price: '$8.00' },
          { name: 'Banana',     price: '$9.00' },
          { name: 'Strawberry', price: '$9.00' },
          { name: 'Mamey',      price: '$10.00' },
          { name: 'Papaya',     price: '$10.00' },
        ],
      },
      {
        title: 'Coke Products, Juices & Refreshments',
        items: [
          { name: 'Coke Products',       price: '$5.00' },
          { name: 'Redbull',             price: '$6.00' },
          { name: 'Apple Juice',         price: '$5.00' },
          { name: 'Cranberry Juice',     price: '$5.00' },
          { name: 'Horchata',            price: '$6.00' },
          { name: 'Strawberry Horchata', price: '$6.00' },
          { name: 'Jamaica',             price: '$6.00' },
          { name: 'Pink Obsession',      price: '$8.00' },
          { name: 'Milk',                price: '$6.00' },
        ],
      },
    ],
  },

  // ── TAB 2: FOOD — COMIDAS ─────────────────────────────────────
  {
    id: 'food',
    label: 'Food — Comidas',
    shortLabel: 'Food',
    subcategories: [
      {
        title: 'El Jardín — Salads',
        items: [
          { name: 'Surf and Turf Salad',   price: '$23.00' },
          { name: 'Strawberry Salad',      price: '$19.00' },
          { name: 'Chicken Caesar Salad',  price: '$17.00' },
          { name: 'Elote Tuna Salad',      price: '$20.00' },
        ],
      },
      {
        title: 'Carrusel Classics',
        items: [
          { name: 'Big Breakfast Plate',                  price: '$22.00' },
          { name: 'Avocado Toast',                        price: '$18.00' },
          { name: 'Mexi-Avocado Toast',                   price: '$19.00' },
          { name: 'Bagel Plate',                          price: '$14.00' },
          { name: 'Breakfast Burrito',                    price: '$18.00' },
          { name: 'Yogurt Parfait Bowl',                  price: '$14.00' },
          { name: 'Chilaquiles Rojos',                    price: '$19.00' },
          { name: 'Chilaquiles Verdes',                   price: '$19.00' },
          { name: 'Chilaquiles Morrita',                  price: '$19.00' },
          { name: 'Oatmeal Bowl',                         price: '$13.00' },
          { name: 'Huevos Rancheros',                     price: '$18.00' },
          { name: 'Biscuits n Gravy',                     price: '$15.00' },
          { name: 'Chicken and Bacon Waffle Benedict',    price: '$21.00' },
          { name: 'Chicken Fried Steak',                  price: '$24.00' },
          { name: 'Traditional Eggs Benedict',            price: '$19.00' },
          { name: 'Salmon Benedict',                      price: '$20.00' },
          { name: 'Birria Benedict',                      price: '$20.00' },
        ],
      },
      {
        title: 'Morning Rotations',
        items: [
          { name: 'High Rotation Omelette',   price: '$21.00' },
          { name: 'Healthy Omelette',         price: '$19.00' },
          { name: 'Chile Relleno Omelette',   price: '$23.00' },
          { name: 'N.Y. Steak and Eggs',      price: '$32.00' },
          { name: 'Chilaquiles Burrito',      price: '$23.00' },
          { name: 'Huevos ala Mexicana',      price: '$19.00' },
          { name: 'Huevos ala Veracruzana',   price: '$22.00' },
          { name: 'Huevos Ahogados',          price: '$22.00' },
          { name: 'Huevos con Chorizo',       price: '$18.00' },
          { name: 'Huevos con Jamon',         price: '$18.00' },
        ],
      },
      {
        title: 'Main Stage Entrees',
        items: [
          { name: 'Chicken Alfredo Pasta',    price: '$22.00' },
          { name: 'Cajun Ala Penne Pasta',    price: '$23.00' },
          { name: 'Salmon Plate',             price: '$25.00' },
          { name: 'Camarones Ala Diabla',     price: '$24.00' },
          { name: 'Ribeye Steak',             price: '$35.00' },
        ],
      },
      {
        title: 'Carrusel Burgers',
        items: [
          { name: 'Breakfast Burger',          price: '$19.00' },
          { name: "Texas Hold'em Burger",      price: '$22.00' },
          { name: 'Nacho Cheese Smash Burger', price: '$21.00' },
        ],
      },
      {
        title: 'Sandwiches',
        note: '⚡ ALL SANDWICHES COME WITH FRIES!!!',
        items: [
          { name: 'Carrusel BLT',              price: '$19.00' },
          { name: 'Turkey Club',               price: '$20.00' },
          { name: 'Buffalo Chicken Sandwich',  price: '$22.00' },
          { name: 'N.Y. Steak Sandwich',       price: '$26.00' },
          { name: 'Grilled Cheese',            price: '$18.00' },
          { name: 'Croissant Sandwich',        price: '$19.00' },
          { name: 'Chicken Pesto Sandwich',    price: '$20.00' },
          { name: 'Turkey Sandwich',           price: '$20.00' },
          { name: 'Birria Sliders (4pcs)',      price: '$17.00' },
        ],
      },
    ],
  },

  // ── TAB 3: SUGARLAND, STREET CLASSICS & CRUSTS ───────────────
  {
    id: 'sugarland',
    label: 'Sugarland & Street',
    shortLabel: 'Sweets',
    subcategories: [
      {
        title: 'Sugarland — Pancakes, Waffles & Crepes',
        items: [
          { name: 'Creme Brulee French Toast',    price: '$18.00' },
          { name: 'Traditional French Toast',     price: '$17.00' },
          { name: 'Belgian Waffle',               price: '$16.00' },
          { name: 'Matcha Pancakes',              price: '$19.00' },
          { name: 'Red Velvet Pancakes',          price: '$19.00' },
          { name: 'Ube Pancakes',                 price: '$19.00' },
          { name: 'Funnel Cake',                  price: '$18.00' },
          { name: 'Crepe',                        price: '$17.00' },
          { name: 'Chicken and Waffles',          price: '$21.00' },
          { name: 'Stuffed French Toast',         price: '$18.00' },
          { name: 'Chocolate Chip Pancakes',      price: '$19.00' },
          { name: 'Tiramisu French Toast',        price: '$19.00' },
          { name: 'Buttermilk Pancakes',          price: '$16.00' },
          { name: 'Blueberry Pancakes',           price: '$17.00' },
          { name: 'Strawberry Heaven Pancakes',   price: '$19.00' },
          { name: 'Oreo Pancakes',                price: '$19.00' },
          { name: 'Over the Rainbow Pancakes',    price: '$19.00' },
          { name: 'Japanese Souffle Pancakes',    price: '$20.00' },
        ],
      },
      {
        title: 'Street Classics',
        items: [
          { name: 'Queso Birria Tacos (3pcs)',         price: '$20.00' },
          { name: 'Soft Baja Shrimp Tacos (2pcs)',     price: '$17.00' },
          { name: 'Crispy Shrimp Tacos (2pcs)',        price: '$17.00' },
          { name: 'Enchiladas',                        price: '$19.00' },
          { name: 'Nachos',                            price: '$18.00' },
          { name: 'Chile Relleno',                     price: '$19.00' },
          { name: 'Fajitas Plate',                     price: '$22.00' },
          { name: 'Molcajete',                         price: '$32.00' },
          { name: 'Enmoladas (Mole Enchiladas)',       price: '$20.00' },
          { name: 'Taquitos Dorados',                  price: '$18.00' },
        ],
      },
      {
        title: 'Carrusel Crusts — Pizza',
        items: [
          { name: 'Birria Pizza',           price: '$25.00' },
          { name: 'Pepperoni Pizza',        price: '$20.00' },
          { name: 'Al Pastor Pizza',        price: '$23.00' },
          { name: 'Chocolate Dessert Pizza',price: '$20.00' },
        ],
      },
      {
        title: 'Carrusel Boards',
        items: [
          { name: 'Brunch Board',                 price: '$35.00' },
          { name: 'Dessert Board (Tea Party)',    price: '$30.00' },
          { name: 'Chocolate (Fondue) Board',     price: '$20.00' },
        ],
      },
    ],
  },

  // ── TAB 4: BAR MENU ───────────────────────────────────────────
  {
    id: 'bar',
    label: 'Bar Menu',
    shortLabel: 'Bar',
    subcategories: [
      {
        title: 'First Ride Cocktail Drinks',
        items: [
          { name: 'Cloud Nine',        price: '$18.00' },
          { name: 'High Noon',         price: '$17.00' },
          { name: 'Flamingo Blush',    price: '$18.00' },
          { name: 'Golden Ticket',     price: '$18.00' },
          { name: 'Teddy Bear Picnic', price: '$18.00' },
          { name: 'Bend and Snap',     price: '$17.00' },
        ],
      },
      {
        title: 'Wild Ride Cocktail Drinks',
        items: [
          { name: 'Bronco Buck',                      price: '$17.00' },
          { name: 'El Semental',                      price: '$17.00' },
          { name: "Have a Drink, Save a Cowboy",      price: '$18.00' },
          { name: 'Mustang MediaNoche',               price: '$18.00' },
          { name: 'Vaquero De Hierro',                price: '$17.00' },
        ],
      },
      {
        title: 'Mimosas',
        items: [
          { name: 'Classic Mimosa',     price: '$11.00' },
          { name: 'Guava Mimosa',       price: '$11.00' },
          { name: 'Mango Mimosa',       price: '$11.00' },
          { name: 'Peach Mimosa',       price: '$11.00' },
          { name: 'Pineapple Mimosa',   price: '$11.00' },
          { name: 'Strawberry Mimosa',  price: '$11.00' },
          { name: 'Mimosa Flight',      price: '$38.00' },
        ],
      },
      {
        title: 'Signature Ride Margaritas',
        items: [
          { name: 'Margarita Tower', price: '$45.00' },
          { name: 'Margaritas',      price: '$15.00' },
        ],
      },
      {
        title: 'Cantarito',
        items: [
          { name: 'Cantarito', price: '$18.00' },
        ],
      },
      {
        title: 'Michelada',
        items: [
          { name: 'Michelada', price: '$16.00' },
        ],
      },
      {
        title: 'Tequila',
        items: [
          { name: '1800',                     price: '$12.00+' },
          { name: '7 Leguas',                 price: '$13.00+' },
          { name: '818',                      price: '$11.00+' },
          { name: '8 Ultra Anejo',            price: '$35.00' },
          { name: 'Adelita',                  price: '$15.00' },
          { name: 'Adictivo Double Reposado', price: '$20.00' },
          { name: 'Aman Rosa',                price: '$15.00+' },
          { name: 'Calirosa',                 price: '$13.00+' },
          { name: 'Casa Azul',                price: '$13.00+' },
          { name: 'Casa del Sol',             price: '$12.00+' },
          { name: 'Casa Dragon',              price: '$18.00+' },
          { name: 'Casa Maestro',             price: '$18.00+' },
          { name: 'Casa Noble',               price: '$18.00+' },
          { name: 'Casamigos',                price: '$13.00+' },
          { name: 'Cazadores',                price: '$10.00+' },
          { name: 'Cazadores',                price: '$9.00+' },
          { name: 'Centenario',               price: '$12.00+' },
          { name: 'Chamuco',                  price: '$14.00' },
          { name: 'Cincoro',                  price: '$18.00+' },
          { name: 'Clase Azul',               price: '$25.00+' },
          { name: 'Corzo',                    price: '$13.00+' },
          { name: 'Dalia',                    price: '$13.00' },
          { name: 'Don Julio',                price: '$12.00+' },
          { name: 'Don Pilar',                price: '$18.00' },
          { name: 'Don Pilar',                price: '$13.00' },
          { name: 'Don Ramon',                price: '$18.00+' },
          { name: 'Ecuarenta',                price: '$12.00+' },
          { name: 'El Tequilero',             price: '$13.00+' },
          { name: 'El Tesoro',                price: '$13.00+' },
          { name: 'Espolon',                  price: '$13.00+' },
          { name: 'Gran Diamante, Cali Fino', price: '$55.00' },
          { name: 'Herradura',                price: '$12.00+' },
          { name: 'Hornitos',                 price: '$10.00+' },
          { name: 'Jimador',                  price: '$10.00+' },
          { name: 'La Mula Ocho',             price: '$14.00' },
          { name: 'Lobos',                    price: '$12.00+' },
          { name: 'Luna Azul',                price: '$11.00+' },
          { name: 'Maestro Dobel',            price: '$18.00+' },
          { name: 'Milagro',                  price: '$0+' },
          { name: 'Milagro Blanco',           price: '$12.00' },
          { name: 'Partida',                  price: '$15.00' },
          { name: 'Partida',                  price: '$13.00' },
          { name: 'Patron',                   price: '$12.00+' },
          { name: 'Piedra Azul',              price: '$10.00+' },
          { name: 'Santo',                    price: '$14.00+' },
          { name: 'Tanteo',                   price: '$14.00' },
          { name: 'Tequila Migave',           price: '$13.00' },
          { name: 'Tres Generaciones',        price: '$12.00+' },
          { name: 'Volcan de mi Tierra',      price: '$25.00' },
        ],
      },
      {
        title: 'Mezcal',
        items: [
          { name: 'Burrito Fiestero',         price: '$14.00' },
          { name: 'Clase Azul Black',         price: '$45.00' },
          { name: 'Clase Azul Turquoise',     price: '$30.00' },
          { name: 'Del Maguey (Chichicapa)',  price: '$25.00' },
          { name: 'Del Maguey (Vida)',        price: '$15.00' },
          { name: 'Dos Hombres',             price: '$22.00' },
          { name: 'El Placer',               price: '$15.00' },
          { name: 'Ilegal',                  price: '$40.00' },
          { name: 'Ilegal Joven',            price: '$14.00' },
          { name: 'La Luna',                 price: '$14.00' },
          { name: 'Mal Bien',               price: '$15.00' },
          { name: 'Mezcal Union Uno',        price: '$14.00' },
          { name: 'Silencio',               price: '$14.00' },
          { name: 'Sombra (Joven)',          price: '$20.00' },
          { name: 'Sombra (Reposado)',       price: '$23.00' },
        ],
      },
      {
        title: 'Cognacs',
        items: [
          { name: 'Courvoisier VS',     price: '$11.00' },
          { name: "D'ussé",             price: '$16.00' },
          { name: 'Grand Mariner',      price: '$14.00' },
          { name: 'Hennessy Black',     price: '$18.00' },
          { name: 'Hennessy VS',        price: '$15.00' },
          { name: 'Martell',            price: '$14.00+' },
          { name: 'Rémy Martin VSOP',   price: '$16.00' },
          { name: 'Rémy Martin XO',     price: '$30.00' },
        ],
      },
      {
        title: 'Whiskey',
        items: [
          { name: "Buchanan's 12",          price: '$15.00' },
          { name: "Buchanan's 15",          price: '$13.00' },
          { name: "Buchanan's 18",          price: '$21.00' },
          { name: "Buchanan's Master",      price: '$14.00' },
          { name: "Buchanan's Pineapple",   price: '$15.00' },
          { name: "Buchanan's Red Seal",    price: '$30.00' },
          { name: "Buchanan's Two Souls",   price: '$25.00' },
          { name: 'Basil Hayden Toast',     price: '$15.00' },
          { name: 'Blue Label Johnnie Walker', price: '$38.00' },
          { name: 'Black Label Johnnie Walker', price: '$15.00' },
          { name: 'Chivas Regal',           price: '$12.00+' },
          { name: 'Crown Royal',            price: '$10.00' },
          { name: 'Double Black Label',     price: '$15.00' },
          { name: 'Gold Bar Whiskey',       price: '$23.00' },
          { name: 'Gold Black Bar Whiskey', price: '$25.00' },
          { name: 'Gold Label Johnnie Walker', price: '$30.00' },
          { name: 'Green Label Johnnie Walker', price: '$25.00' },
          { name: 'Jack Daniels',           price: '$9.00' },
          { name: 'Jameson',                price: '$17.00' },
          { name: 'Jameson (Orange)',       price: '$10.00' },
          { name: 'Knob Creek Rye',         price: '$15.00' },
          { name: 'Makers Mark',            price: '$9.00' },
          { name: 'Red Johnnie Walker',     price: '$14.00' },
          { name: 'Skrewball',              price: '$12.00' },
        ],
      },
      {
        title: 'Vodka',
        items: [
          { name: 'Absolut',               price: '$10.00' },
          { name: 'Absolut Citron',        price: '$9.00' },
          { name: 'Absolut Mandarin',      price: '$9.00' },
          { name: 'Ciroc',                 price: '$10.00' },
          { name: 'Ciroc Summer Citrus',   price: '$10.00' },
          { name: 'Grey Goose',            price: '$14.00' },
          { name: 'Hypnotiq',              price: '$9.00' },
          { name: 'Ketel One',             price: '$11.00' },
          { name: 'Skyy',                  price: '$9.00' },
          { name: 'Smirnoff Spicy Tamarind', price: '$9.00' },
          { name: "Tito's",                price: '$11.00' },
          { name: 'X-Rated',              price: '$9.00' },
        ],
      },
      {
        title: 'Gin',
        items: [
          { name: 'Bombay Sapphire', price: '$14.00' },
          { name: 'Hendricks',       price: '$14.00' },
          { name: 'Tanqueray',       price: '$14.00' },
        ],
      },
      {
        title: 'Brandy',
        items: [
          { name: 'Don Pedro Reserva Especial', price: '$12.00' },
          { name: 'Fundador',                   price: '$18.00' },
          { name: 'Presidente',                 price: '$11.00' },
          { name: 'Torres 10',                  price: '$10.00' },
        ],
      },
      {
        title: 'Wine',
        items: [
          { name: 'Sauvignon Blanc', price: '$9.00' },
          { name: 'Pinot Noir',      price: '$9.00' },
        ],
      },
      {
        title: 'Bottle Service',
        items: [
          { name: 'Bel Air Bleu',    price: '$150.00' },
          { name: 'Bel Air Luxe',    price: '$200.00' },
          { name: 'Bel Air Rose',    price: '$175.00' },
          { name: 'Moet Splitz Mini', price: '$15.00' },
        ],
      },
      {
        title: 'Beers On Draft',
        items: [
          { name: 'Coors Light',                               price: '$11.00' },
          { name: 'Corona Extra',                              price: '$11.00' },
          { name: 'Little Sumpin\'',                           price: '$11.00' },
          { name: 'Modelo Especial',                           price: '$11.00' },
          { name: 'Modelo Negra',                              price: '$11.00' },
          { name: 'NUMB NUMB Juice',                           price: '$11.00' },
          { name: 'Old Caz (Chismosa)',                        price: '$11.00' },
          { name: 'Old Caz (Surly Temple)',                    price: '$11.00' },
          { name: 'Pacifico',                                  price: '$11.00' },
          { name: 'Schillings Cider (Rotating Seasonal)',      price: '$11.00' },
          { name: 'Truly Wild Berry',                          price: '$11.00' },
        ],
      },
    ],
  },

  // ── TAB 5: KIDS & SIDES ───────────────────────────────────────
  {
    id: 'kids',
    label: 'Kids & Sides',
    shortLabel: 'Kids',
    subcategories: [
      {
        title: 'Kids Food',
        items: [
          { name: 'Happy Cakes Meal (Bacon, Sausage & Egg — Buttermilk or Chocolate)', price: '$12.00' },
          { name: 'French Toast',              price: '$11.00' },
          { name: 'Pink Heart Waffles',        price: '$12.00' },
          { name: 'Chicken Nuggets',           price: '$11.00' },
          { name: 'Cheeseburger UFO',          price: '$12.00' },
          { name: 'Kids Pizza',                price: '$11.00' },
          { name: 'Croissant Sandwich Kids',   price: '$10.00' },
          { name: 'Grilled Cheese',            price: '$8.00' },
          { name: 'Mac and Cheese',            price: '$8.00' },
          { name: 'Cheese Quesadilla',         price: '$8.00' },
          { name: 'Corn Dog',                  price: '$8.00' },
          { name: 'Cereal Bowl',               price: '$6.00' },
        ],
      },
      {
        title: 'Kids Drinks',
        items: [
          { name: 'Kids Agua Fresca',      price: '$5.00' },
          { name: 'Kids Apple Juice',      price: '$5.00' },
          { name: 'Kids Fresh Orange Juice', price: '$5.00' },
          { name: 'Kids Milk',             price: '$5.00' },
          { name: 'Kids Chocolate Milk',   price: '$5.00' },
          { name: 'Kids Hot Chocolate',    price: '$5.00' },
        ],
      },
      {
        title: 'Kids Extra Charge Sides',
        items: [
          { name: 'Fruit',         price: '$3.00' },
          { name: 'French Fries',  price: '$3.00' },
          { name: 'Eggs',          price: '$3.00' },
          { name: 'Bacon',         price: '$3.00' },
          { name: 'Sausage',       price: '$3.00' },
          { name: 'Yogurt',        price: '$3.00' },
          { name: 'Goldfish',      price: '$3.00' },
        ],
      },
      {
        title: 'Sides — Extras & Add-ons',
        items: [
          { name: 'Meat Add-ons Extra',         price: '$6.00' },
          { name: 'Egg Side',                   price: '$4.00' },
          { name: 'Bacon',                      price: '$4.00' },
          { name: 'Sausage',                    price: '$4.00' },
          { name: 'Hash Browns',                price: '$7.00' },
          { name: 'Country Potatoes',           price: '$7.00' },
          { name: 'Fries',                      price: '$5.00' },
          { name: 'Fruit',                      price: '$7.00' },
          { name: 'Avocado',                    price: '$3.00' },
          { name: 'Black Beans',                price: '$5.00' },
          { name: 'Arroz (Rice)',               price: '$5.00' },
          { name: 'Tortillas (3pcs)',            price: '$4.00' },
          { name: 'Biscuit Bread',              price: '$4.00' },
          { name: 'Side of Bread',              price: '$2.00' },
          { name: 'Short Stack (Pancakes)',     price: '$8.00' },
          { name: 'Cheese (Queso)',             price: '$3.00' },
          { name: 'Sour Cream',                 price: '$2.00' },
          { name: 'Salsa',                      price: '$2.00' },
          { name: 'Pico de Gallo',              price: '$2.00' },
          { name: 'Yogurt',                     price: '$4.00' },
          { name: 'Jalapeno Slices',            price: '$2.00' },
          { name: 'Pepperoncini Pepper (3pcs)', price: '$1.00' },
          { name: 'Chiles Asados (Grilled Jalapenos, 3pcs)', price: '$2.00' },
          { name: 'Chiles Asados (Torreados, 2pcs)',         price: '$3.00' },
          { name: 'Chile Relleno Ala Carte',    price: '$12.00' },
          { name: 'NY Steak Ala Carte',         price: '$18.00' },
          { name: 'Birria (Consome)',            price: '$3.00' },
          { name: 'Extra Strawberries',         price: '$3.00' },
          { name: 'Extra Banana',               price: '$2.00' },
          { name: 'Cotton Candy (Bag)',         price: '$7.00' },
          { name: 'Ice Cream (1 Scoop)',        price: '$3.00' },
        ],
      },
      {
        title: 'Desserts',
        items: [
          { name: 'The Affogato',             price: '$10.00' },
          { name: 'Pan Dulce (Conchitas, 3pcs)', price: '$12.00' },
          { name: 'Tres Leches Cake',         price: '$12.00' },
          { name: 'Banana Split',             price: '$13.00' },
          { name: 'Strawberry Cake',          price: '$12.00' },
          { name: 'Tiramisu Cake',            price: '$11.00' },
          { name: 'Banana Bread Pudding',     price: '$12.00' },
        ],
      },
    ],
  },
]

const ORDER_URL = 'https://order.toasttab.com/online/cafe-carrusel'

export function InteractiveMenu() {
  const [activeTab, setActiveTab] = useState<string>('drinks')

  const activeData = MENU_TABS.find((t) => t.id === activeTab)!

  return (
    <section id="menu" className="relative bg-[#FF1493] py-20 md:py-32 px-4 md:px-10 lg:px-20">

      {/* Subtle radial bg shimmer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(234,179,8,0.1) 0%, transparent 65%)',
        }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center text-center mb-14"
      >
        <div className="flex items-center gap-5 mb-5">
          <div className="h-px w-12 bg-yellow-400/50" />
          <span className="font-sans text-[10px] tracking-[0.38em] uppercase text-yellow-300/80">
            The Menu
          </span>
          <div className="h-px w-12 bg-yellow-400/50" />
        </div>
        <h2
          className="font-serif font-black text-white leading-tight mb-4"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 3.75rem)' }}
        >
          Crafted for{' '}
          <em className="italic font-normal text-yellow-300">Every Craving</em>
        </h2>
        <p className="font-sans text-base text-white/65 max-w-md leading-relaxed">
          From dawn espresso to weekend cocktail towers — Carrusel has a dish for every mood.
        </p>
      </motion.div>

      {/* ── Tab Bar ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-8"
      >
        <div
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_TABS.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-shrink-0 px-5 py-3 font-sans text-[11px] tracking-[0.18em]
                             uppercase transition-all duration-200 cursor-pointer whitespace-nowrap
                             font-semibold border-2
                             ${isActive
                    ? 'bg-white text-[#C71585] border-white shadow-lg'
                    : 'bg-white/10 border-white/25 text-white/80 hover:bg-white/20 hover:border-white/40 hover:text-white backdrop-blur-md'
                  }`}
              >
                <span className="lg:hidden">{tab.shortLabel}</span>
                <span className="hidden lg:inline">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* ── Tab Panel ───────────────────────────────────────────── */}
      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-label={activeData.label}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            {activeData.subcategories.map((sub, si) => (
              <motion.div
                key={sub.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: si * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="glass-pink rounded-none p-6 md:p-8"
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)',
                }}
              >
                {/* Subcategory header */}
                <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-white/20">
                  <div>
                    <h3 className="font-serif font-bold text-white text-lg md:text-xl leading-snug">
                      {sub.title}
                    </h3>
                    {sub.note && (
                      <p className="font-sans text-[11px] text-yellow-300 font-semibold tracking-wide mt-1.5">
                        {sub.note}
                      </p>
                    )}
                  </div>
                  {/* Gold accent line */}
                  <div className="flex-shrink-0 w-8 h-0.5 bg-yellow-400/60 mt-3 hidden sm:block" />
                </div>

                {/* Items grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {sub.items.map((item) => (
                    <div
                      key={`${item.name}-${item.price}`}
                      className={`flex items-center justify-between gap-3 px-3 py-2.5
                                  border border-white/10 hover:border-white/25 hover:bg-white/10
                                  transition-all duration-150
                                  ${item.outOfStock ? 'opacity-50' : ''}`}
                    >
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span className={`font-sans text-sm text-white/90 leading-snug font-medium
                                          ${item.outOfStock ? 'line-through decoration-red-400' : ''}`}>
                          {item.name}
                        </span>
                        {item.outOfStock && (
                          <span className="font-sans text-[9px] tracking-[0.15em] uppercase
                                           text-red-300 font-bold bg-red-900/40 px-1.5 py-0.5 flex-shrink-0">
                            OUT OF STOCK
                          </span>
                        )}
                      </div>
                      <span className="font-sans text-sm text-yellow-300 font-bold flex-shrink-0 tabular-nums">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full menu CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex justify-center mt-12"
      >
        <a
          href={ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 px-10 py-4
                     bg-white text-[#C71585] hover:bg-yellow-400 hover:text-white
                     font-sans text-[11px] tracking-[0.3em] uppercase font-bold
                     transition-all duration-250 cursor-pointer
                     shadow-[0_0_30px_rgba(255,255,255,0.25)]"
        >
          View Full Menu &amp; Order Online
          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
            viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </motion.div>
    </section>
  )
}
