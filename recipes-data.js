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
		difficulty:"Easy",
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
		id:"long-island-iced-tea",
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
	{
		id:"amaretto-sour",
		name: "Amaretto Sour",
		desc:"Sweet, nutty & perfectly balanced with a smooth citrus kick",
		image: "img/amaretto-sour.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base: [
			"Liqueur"
		],
		ingredients:[
			"60ml Amaretto",
			"30ml fresh lemon juice",
			"15ml sugar syrup",
			"Egg white (optional)",
			"Ice cubes",
			"Lemon wheel and cherry for garnish"
		],
		method:[
			"Pour Amaretto, lemon juice, sugar syrup, and egg white (if using) into a shaker",
			"Dry shake (without ice) to emulsify the egg white",
			"Add ice cubes and shake again until well chilled",
			"Strain into a rocks glass filled with ice",
			"Garnish with a lemon wheel and cherry"
		],
		tip:[
			"Use fresh lemon juice for the best flavor",
			"Egg white adds a creamy texture but can be omitted",
			"Adjust sugar syrup to taste for desired sweetness"
		]
	},
	{
		id:"bacardi-cocktail",
		name: "Bacardi Cocktail",
		desc:"A refreshing and zesty cocktail with a perfect balance of sweetness and citrus",
		image: "img/bacardi-cocktail.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base: [
			"Rum"
		],
		ingredients:[
			"50ml Bacardi Superior Rum",
			"25ml fresh lime juice",
			"10ml grenadine syrup",
			"Ice cubes",
			"Lime wheel for garnish"
		],
		method:[
			"Fill a shaker with ice cubes",
			"Add Bacardi Superior Rum, fresh lime juice, and grenadine syrup",
			"Shake well until chilled",
			"Strain into a chilled cocktail glass",
			"Garnish with a lime wheel"
		],
		tip:[
			"Use fresh lime juice for the best flavor",
			"Adjust grenadine syrup to taste for desired sweetness",
			"Chill the glass beforehand to keep the cocktail cold"
		],
	},
	{
		id:"black-russian",
		name: "Black Russian",
		desc:"A simple yet bold cocktail with a rich coffee flavor",
		image: "img/black-russian.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base: [
			"Vodka",
			"Liqueur"
		],
		ingredients:[
			"50ml Vodka",
			"25ml Kahlua or coffee liqueur",
			"Ice cubes"
		],
		method:[
			"Fill a rocks glass with ice cubes",
			"Add vodka and coffee liqueur",
			"Stir gently to combine"
		],
		tip:[
			"Use quality vodka and coffee liqueur for the best flavor",
			"Adjust the ratio to taste for desired strength",
			"Serve over ice in a rocks glass"
		]
	},
	{
		id:"bloody-mary",
		name: "Bloody Mary",
		desc:"A savory and spicy cocktail perfect for brunch",
		image: "img/bloody-mary.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base: [
			"Vodka"
		],
		ingredients:[
			"50ml Vodka",
			"100ml tomato juice",
			"15ml fresh lemon juice",
			"2 dashes Worcestershire sauce",
			"2 dashes hot sauce (Tabasco)",
			"Pinch of salt and pepper",
			"Ice cubes",
			"Celery stalk and lemon wedge for garnish"
		],
		method:[
			"Fill a tall glass with ice cubes",
			"Add vodka, tomato juice, lemon juice, Worcestershire sauce, hot sauce, salt, and pepper",
			"Stir well to combine",
			"Garnish with a celery stalk and lemon wedge"
		],
		tip:[
			"Adjust the amount of hot sauce to your preferred spice level",
			"Use fresh lemon juice for the best flavor",
			"Chill the glass beforehand to keep the cocktail cold"
		]
	},
	{
		id:"blue-hawaii",
		name: "Blue Hawaii",
		desc:"A tropical and vibrant cocktail with a refreshing taste",
		image: "img/blue-hawaii.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base: [
			"Rum",
			"vodka",
			"Liqueur"
		],
		ingredients:[
			"30ml light rum",
			"30ml vodka",
			"15ml blue curaçao",
			"60ml pineapple juice",
			"15ml blue huawaii syrup(optional)",
			"15ml fresh lemon juice",
			"Ice cubes",
			"Pineapple slice and cherry for garnish"
		],
		method:[
			"Fill a shaker with ice cubes",
			"Add light rum, vodka, blue curaçao, pineapple juice, blue hawaii syrup, and lemon juice",
			"Shake well until chilled",
			"Strain into a tall glass filled with ice cubes",
			"Garnish with a pineapple slice and cherry"
		],
		tip:[
			"Use fresh pineapple juice for the best flavor",
			"Adjust blue hawaii syrup to taste for desired sweetness",
			"Chill the glass beforehand to keep the cocktail cold"
		],
	},
	{
		id:"blue-kamikaze",
		name: "Blue Kamikaze",
		desc:"A vibrant and tangy cocktail with a refreshing citrus kick",
		image: "img/blue-kamikaze.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base: [
			"Vodka",
			"Liqueur"
		],
		ingredients:[
			"40ml Vodka",
			"20ml blue curaçao",
			"20ml fresh lime juice",
			"20ml sugar syrup (optional)",
			"Ice cubes",
		],
		method:[
			"Fill a shaker with ice cubes",
			"Add vodka, blue curaçao, fresh lime juice, and sugar syrup",
			"Shake well until chilled",
			"Strain into a chilled cocktail glass",
			"Garnish with a lime wheel"
		],
		tip:[
			"Use fresh lime juice for the best flavor",
			"Adjust sugar syrup to taste for desired sweetness",
			"Chill the glass beforehand to keep the cocktail cold"
		]
	},
	{
		id:"blue-lagoon",
		name: "Blue Lagoon",
		desc:"A bright and refreshing cocktail with a tropical twist",
		image: "img/blue-lagoon.jpg",
		difficulty:"Easy",
		time:"5 mins",
		base: [
			"Vodka",
			"Liqueur"
		],
		ingredients:[
			"40ml Vodka",
			"20ml blue curaçao",
			"20ml fresh lime juice",
			"20ml sugar syrup (optional)",
			"Top up with lemonade or soda",
			"Ice cubes"
		],
		method:[
			"Fill a shaker with ice cubes",
			"Add vodka, blue curaçao, fresh lime juice, and sugar syrup",
			"Shake well until chilled",
			"Strain into a chilled cocktail glass",
			"Top up with lemonade or soda",
			"Garnish with a lime wheel"
		],
		tip:[
			"Use fresh lime juice for the best flavor",
			"Adjust sugar syrup to taste for desired sweetness",
			"Chill the glass beforehand to keep the cocktail cold"
		]
	},
];