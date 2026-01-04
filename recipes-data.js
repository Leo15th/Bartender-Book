const RECIPES = [
    {
        id: "mojito",
        name: "Mojito",
        desc:"Refreshing & Minty Classic",
        image: "img/mojito.jpg",
        difficulty: "Easy",
        time: "5 mins",
        base: ["Rum"],

        ingredients: [
            "50ml white rum",
            "25ml fresh lime juice",
            "20ml sugar syrup",
            "8-10 mint leaves",
            "3 lime slice",
            "Soda water",
            "Crushed ice"
        ],

        method: [
            "Cut the lime slice to small pieces",
            "Gently muddle mint with lime, sugar syrup",
            "Fill the glass with crush ice",
            "Add rum and lime juice. Stir Gently",
            "Top with Soda water",
        ],

        tip:[
            "Never shred the mint - Press gentle",
            "Crushed ice keeps the drink colder",
            "Clap mint before muddle to release aroma"
        ]
    },
	{
    	id: "espresso-martini",
    	name: "Espresso Martini",
    	desc: "Rich, Smooth & Energizing Classic",
    	image: "img/espressoMartini.jpg",
    	difficulty: "Easy",
    	time: "5 mins",
    	base: ["Vodka"],

    	ingredients: [
      	"50ml vodka",
        	"30ml fresh espresso",
        	"20ml coffee liqueur",
        	"10ml sugar syrup",
        	"Ice cubes",
        	"3 coffee beans"
    	],

    	method: [
       	"Fill a shaker with ice",
       	"Add vodka, espresso, coffee liqueur and sugar syrup",
       	"Shake hard until well chilled and foamy",
       	"Double strain into a chilled martini glass",
       	"Garnish with coffee beans"
   	],
		tip: [
      	"Use freshly brewed espresso for best crema",
       	"Shake hard to create a thick foam layer",
       	"Chill the glass to keep the drink cold longer"
    	]
	},
	{
		id:"negroni",
		name:"Negroni",
		desc:"Bold, Bitter & Perfectly Balanced",
		image:"img/negroni.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base:["Gin"],
		
		ingredients:[
			"30ml gin",
			"30ml campari",
			"30ml sweet vermouth",
			"Ice cubes",
			"Orange peel"
		],
		
		method:[
			"Fill a rocks glass with ice",
        	"Add gin, Campari, and sweet vermouth",
        	"Stir gently until well chilled",
        	"Garnish with an orange peel"
		],
		
		tip:[
			"Use a large ice cube to reduce dilution",
			"Express orange peel oils over the drink",
			"Stir, never shake, to keep clarity"
		]
	},
	{
		id:"margarita",
		name:"Margarita",
		desc:"Crisp, Tangy & Refreshing Classic",
		image:"img/margarita.jpg",
		difficulty:"easy",
		time:"5 mins",
		base:["Tequila"],
		
		ingredients: [
			"50ml Tequila",
			"20ml Triple sec",
			"25ml lime juice",
			"25ml sugar syrup(optional)",
			"salt(for rim)",
		],
		
		method: [
			"Rim the glass with lime and dip into salt",
			"Fill the shaker with ice",
			"Add Tequila, triple sec, lime juice and sugar syrup",
			"Shake well until chilled",
			"Strain into prepare glass",
		],
		
		tip: [
			"Use fresh lime juice for best flavour",
			"Adjust triple sec for sweetness balance",
			"Chill the glass for a sharper taste",
		]
	},
	{
		id:"old-fashioned",
		name:"Old Fashioned",
		desc:"Strong, Smooth & Timeless Classic",
		image:"img/old-fashioned.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base:["Whiskey"],
		
		ingredients:[
			"60ml bourbon or rye whiskey",
        "1 sugar cube (or 10ml sugar syrup)",
        "2–3 dashes Angostura bitters",
        "Orange peel",
        "Ice cube"
		],
		
		method:[
			"Place sugar cube in the glass",
        "Add bitters and a splash of water",
        "Muddle until sugar dissolves",
        "Add a large ice cube",
        "Pour in whiskey and stir gently",
        "Express orange peel oils and garnish"
		],
		tip: [
        "Use a large ice cube to slow dilution",
        "Rye gives a spicier taste, bourbon is sweeter",
        "Do not over-stir to keep the drink strong"
    ]
	},
	{
		id: "pina-colada",
		name: "Pina Colada",
		desc: "Creamy, Tropocal & Smooth Classic",
		image: "img/pina-colada.jpg",
		difficulty: "Easy",
		time: "5 mins",
		base: ["Rum"],
		
		ingredients: [
			"45ml white rum",
			"30ml coconut cream",
			"60ml pineapple juice",
			"Ice cubes",
				
			"Pineapple slice",
			"Maraschino cherry"
		],
		method: [
			"Add rum, coconut cream and pineapple juice into a blender",
			"Add a scoop of ice",
			"Blend until smooth and creamy",
			"Pour into a chilled glads",
			"Garnish with pineapple and cherry"
		],
		tip: [
		"Use coconut cream, not coconut milk, for richness",
		"Fresh pineapple juice gives better flavour",
		"Blend longer for a smoother texture"
		]
	},
	{
		id:"long-island",
		name: "Long Island",
		desc:"Strong, Refreshing & Deceptively Smooth",
		image: "img/long-island.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base: [
			"Rum",
			"Vodka",
			"Gin",
			"Tequila",
			"Liqueur"
		],
		ingredients:[
			"15ml white rum",
			"15ml gin",
			"15ml vodka",
			"15ml tequila",
			"15ml contreau or triple sec",
			"20ml syrup",
			"30ml lemon juice",
			"Coca-Cola"
		],
		method:[
			"Fill a high ball glass with ice",
			"Add rum, vodka, gin, tequila and contreau",
			"Add lemon juice and sugar syrup",
			"Stir gently to combine",
			"Top with cola",
			"Garnish with lemon wedge"
		],
		tip:[
			"Use equal measure to keep balance",
			"Do not over pour or it will be too strong",
			"Top with cola slowly to keep color"
		]
	},
	{
		id:"long-island iced tea",
		name: "Long Island Iced Tea",
		desc:"Strong, Refreshing & Deceptively Smooth",
		image: "img/long-island.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base: [
			"Rum",
			"Vodka",
			"Gin",
			"Tequila",
			"Liqueur"
		],
		ingredients:[
			"15ml white rum",
			"15ml gin",
			"15ml vodka",
			"15ml tequila",
			"15ml contreau or triple sec",
			"20ml syrup",
			"20ml lemon juice",
			"iced tea lemon"
		],
		method:[
			"Fill a high ball glass with ice",
			"Add rum, vodka, gin, tequila and contreau",
			"Add lemon juice and sugar syrup",
			"Stir gently to combine",
			"Top with iced tea lemon",
			"Garnish with lemon wedge"
		],
		tip:[
			"Use equal measure to keep balance",
			"Do not over pour or it will be too strong",
			"Top with iced tea lemon slowly to keep color"
		]
	},
]