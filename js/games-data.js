// ===== Game pages: fill in one entry per game. =====
// (Non-game projects like HT Groups work too: leave out play and controls.)
// Each game's page is project?id=<id>  (e.g. project?id=imperfect-defect).
// The order of this list sets the "Previous / Next" links at the bottom of each page.
// Leave a field out (or empty) and its part of the page is hidden.

const GAMES = [
    {
        id: "ht-groups",
        title: "HT Groups",
        meta: "Doggy Daycare Management System · Hybrid App",
        description: "A web app, packaged with Electron, that helps manage doggy daycare and boarding operations: grouping dogs and scheduling. To ease the burden of managing hundreds of dogs by their needs and behaviors, it takes the knowledge out of the employees' heads and puts it into the world (Don Norman).",
        tags: ["React", "Vite", "Tailwind", "Express", "SQLite", "Claude"],
        github: "",
        cover: "images/latest/HTGroups/HTGroups_groupsheet.png",
        play: {
            type: "demo",                                        // a live demo page instead of a game
            url: "play/demos/ht-groups.html",
        },
        controls: [                                              // shown under the demo, phones included
            { keys: ["Drag", "Hold and drag"], action: "move a dog to another yard" },
            { keys: ["Click", "Tap"], action: "a dog to see who they've played with" },
            { keys: ["Energy"], action: "colors the board by each dog's usual energy" },
        ],
        roles: [
            { label: "Built for", text: "The franchised doggy daycare I worked at" },
            { label: "The design", text: "Every feature and experience, focused on usability" },
            { label: "The code", text: "Written with Claude; I directed structure, then reviewed and refined it" },
        ],
        highlights: [
            { title: "No roster to type", text: "Each day's dogs, their profiles and their check-in status come straight from the MyTime API. A one-time scan of visit history means even a dog's first day starts with a record." },
            { title: "Phones and desk in sync", text: "Yard staff check off tasks, move dogs and file reports from their phones, and the desk sees it right away, including who did it." },
            { title: "Energy learned from history", text: "A dog's typical yard energy is worked out from the groups they've been in, so new staff know how a dog tends to play without having to ask." },
            { title: "Set up once, used everywhere", text: "Each yard's cap, wall height, allowed sizes and indoor status, and a townhome layout that matches the building, are set once in Settings. The Group Sheet, Townhomes and Dog Placement all build on that setup." },
        ],                                          // TODO: optional
        screenshots: [
            { src: "images/latest/HTGroups/HTGroups_groupsheet.png", caption: "Group sheet" },
            { src: "images/latest/HTGroups/HTGroups_townhomes.png", caption: "Townhomes" },
            { src: "images/latest/HTGroups/HTGroups_tasks.png", caption: "Tasks" },
            { src: "images/latest/HTGroups/HTGroups_profiles.png", caption: "Profiles" },
            { src: "images/latest/HTGroups/HTGroups_settings.png", caption: "Settings" },
        ],
    },
    {
        id: "sandsim",
        title: "SandSim",
        meta: "Sand Simulation + Spellcasting Game",
        description: "A falling-sand game where magic is part of the simulation. Pull drifting mana into patterns to create, throw and erase materials. Inspired by Noita, and still in development.",
        tags: ["GDScript", "C#", "Godot", "Claude"],
        github: "",                                             
        cover: "images/thumbnails/SandSim.webp",
        play: {
            type: "video",                                       
            src: "videos/sandsim.mp4",
            width: 1920,                                         
            height: 1080,
            poster: "images/thumbnails/SandSim.webp",            
        },
        roles: [
            { label: "The design", text: "Key rules and mechanics painstakingly crafted by me. Visuals to come later." },
            { label: "The code", text: "Written with Claude; I directed structure, then reviewed and refined it" },
        ],                                               
        highlights: [
            { title: "Mana you can see", text: "Mana isn't a bar. It drifts through the world as particles, and casting means pulling it into a pattern that determines its behavior." },
        { title: "Spells built like sentences", text: "Sigils are verbs and runes are their inputs. Chain them to make materials, throw them, and more." },
            { title: "Every pixel is a material", text: "16 materials that fall, flow, burn and react. All craftable via spells, and more to come." },
            { title: "Built to run in real time", text: "The world is about 2 million cells. C# for performance and GDScript for flexibility and interfaces." },
        ],
        screenshots: [],
    },
    {
        id: "vplans",
        title: "VPlans",
        meta: "Valorant Coaching Tool · Web App",
        description: "A coaching resource for the Valorant teams I coach: team comps, plays and strategy boards, a comp finder built around each team's agent pools, and availability and scrim scheduling. Pro match data backs up the analysis and points to the VODs.",
        tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Vercel", "Claude"],
        github: "",                                              // private repo
        live: "https://vplans.app",                              // shows a "Visit the live site" link
        cover: "images/vplans/map.webp",
        // no play: the live site can't be embedded (it blocks iframes), so the stage is hidden
        roles: [
            { label: "Built for", text: "The Valorant teams I coach" },
            { label: "The design", text: "Every feature and screen, plus the role system and all of the comp analysis" },
            { label: "The code", text: "Written with Claude; I directed structure, then reviewed and refined it" },
        ],
        highlights: [
            { title: "Comps the way a coach thinks", text: "A comp starts from an archetype like double duelist, then sub-roles (dive or duel duelists, flash or recon initiators) and playstyle tags. All of it is data I set, not hard-coded." },
            { title: "A comp finder for each roster", text: "Each player's agent pool (comfortable, learning, won't play) is matched against every written and pro comp on a map, best fit first, including comps the team is one agent away from." },
            { title: "A strategy board built for Valorant", text: "Step-by-step plays with abilities at their real in-game sizes and textures, walls thrown from the agent, and a Sketch page anyone can use without signing in." },
            { title: "Pro data as evidence", text: "Comps from Riot's official esports data, with pick rates, win rates and attack/defense splits per map, and VOD links to every pro game with that exact comp." },
        ],
        screenshots: [
            { src: "images/vplans/pro.webp", caption: "Pro comps" },
            { src: "images/vplans/map.webp", caption: "Map stats" },
            { src: "images/vplans/sketch.webp", caption: "Sketch board" },
            { src: "images/vplans/archetypes.webp", caption: "Archetypes" },
            { src: "images/vplans/agents.webp", caption: "Agent sub-roles" },
        ],
    },
    {
        id: "dungeon-puzzle",
        title: "Dungeon Puzzle",
        meta: "One of My First Games · Team Project",
        description: "A puzzle game where you navigate 2 wizards simultaneously through a dungeon to find the exit.",
        tags: ["C#", "Unity", "Pixel Art"],
        github: "https://github.com/LucasdeO5/Dungeon-Puzzle",
        cover: "images/thumbnails/Dungeon-Puzzle.webp",
        play: {
            url: "play/unity.html?json=https://lucasdeo5.github.io/Dungeon-Puzzle/Build/Dungeon%20Puzzle%20Builds.json",
            width: 960,                                          
            height: 600,
            poster: "images/thumbnails/Dungeon-Puzzle.webp",
        },
        controls: [
            { keys: ["W A S D", "Arrows"], action: "move" },
            { keys: ["F"], action: "fireball" },
            { keys: ["R"], action: "restart level" },
        ],                                            
        roles: [
            { label: "Team", text: "Key member of discussions about the direction of the game" },
            { label: "Level Design", text: "I was involved with a few levels, especially the challenge levels." },
            { label: "Art", text: "I created the environment art and directed the UI/menus." },
            { label: "Code", text: "Coordinated with the team to implement the core mechanics." },
        ],
        highlights: [
            { title: "Tile-based movement", text: "The player moves both characters simultaneously on a grid-based system." },
            { title: "Puzzle design", text: "The game takes advantage of various obstacles and environmental elements to create challenging puzzles." },
            { title: "Challenge levels", text: "Following the first completion of the game, players can select challenges from the menu to play new levels with new obstacles not included in the base game." },
        ],
        screenshots: [],
    },
    {
        id: "u-and-i",
        title: "U & I",
        meta: "Platformer Experiment",
        description: "An experiment in ragdoll movement and physics-based platforming, including instantly travelling between two 2D levels. The game is incomplete, but playable.",
        tags: ["C#", "Unity"],
        github: "https://github.com/LucasdeO5/U-and-I",
        cover: "images/thumbnails/U-and-I.webp",
        play: {
            url: "play/unity.html?loader=https://lucasdeo5.github.io/U-and-I-build/Build/UI.loader.js",
            width: 960,                                          
            height: 600,
            poster: "images/thumbnails/U-and-I.webp",
        },
        controls: [                                              
            { keys: ["W A S D", "Arrows"], action: "move" },
            { keys: ["Space"], action: "jump" },
            { keys: ["Mouse"], action: "aim your arms" },
            { keys: ["Left click", "Right click"], action: "hold to grab with each hand" },
            { keys: ["Tab"], action: "switch between the front and back rooms" },
        ],
        roles: [
            { label: "Everything", text: "This was made just by me." },
        ],                                               
        highlights: [
            { title: "Ragdoll player", text: "The player character uses a ragdoll physics system, allowing for interesting movement mechanics (try the super jump)." },
            { title: "2 Levels of play", text: "Key mechanic allowing players to instantly travel between two 2D levels." },
        ],
        screenshots: [],
    },
    {
        id: "steampunk",
        title: "Steampunk",
        meta: "Dungeon Crawler · Team Project",
        description: "A short isometric dungeon crawler made for a class.",
        tags: ["GML", "GameMaker", "Pixel Art"],
        github: "https://github.com/GGGalaxy18/Steampunk",
        cover: "images/thumbnails/Steampunk.webp",
        play: {
            url: "https://lucasdeo5.github.io/Steampunk-Build/",
            width: 1366,                                         
            height: 768,
            poster: "images/thumbnails/Steampunk.webp",        
        },
        controls: [
            { keys: ["W A S D", "Arrows"], action: "move" },
            { keys: ["Left click"], action: "slash" },
            { keys: ["Right click"], action: "shoot" },
            { keys: ["R"], action: "reload (when you have scrap)" },
            { keys: ["Space"], action: "dash" },
            { keys: ["E"], action: "interact" },
        ],                                            
        roles: [
            { label: "Team", text: "Team project, made for a class. Helped facilitate discussions during this half a semester-long project." },
            { label: "The code", text: "Most of the programming" },
            { label: "The art", text: "The environment sprite work + some other work here and there (like the scrap icon)." },
        ],
        highlights: [
            { title: "Tile-map level creation", text: "Levels are placed on a tile-map, allowing for flexible level design that is converted to the isometric view on runtime." },
            { title: "Player/Enemy State-machines", text: "State machines control player and enemy behavior." },
        ],
        screenshots: [],
    },
    {
        id: "imperfect-defect",
        title: "Imperfect Defect",
        meta: "Beat 'Em Up Gun Game · Team Project",
        description: "A horror-inspired side-scrolling game focused on gunplay, made for a class.",
        tags: ["GML", "GameMaker", "Pixel Art"],
        github: "https://github.com/GGGalaxy18/GameProjectTwo",
        cover: "images/imperfect-defect/tutorial.png",          

        play: {
            url: "https://lucasdeo5.github.io/Imperfect-Defect-Build/",
            width: 1366,                                         
            height: 768,
            poster: "images/imperfect-defect/title.png",        
        },
        controls: [
            { keys: ["W A S D", "Arrows"], action: "move" },
            { keys: ["Shift"], action: "sprint" },
            { keys: ["Left click"], action: "shoot" },
            { keys: ["F"], action: "flare" },
            { keys: ["Space"], action: "continue" },
            { keys: ["E"], action: "interact" },
            { keys: ["G", "Right click"], action: "grenade" },
        ],

        roles: [
            { label: "Team", text: "Team project, made for a class. Helped facilitate discussions during this half a semester-long project." },
            { label: "The code", text: "Most of the programming" },
        { label: "The art", text: "Most of the sprite work, except for the player character" },
        ],
        highlights: [
            { title: "Multiple gun options", text: "Base camp chest allows for different weapon choices: pistol, shotgun, rifle, smg, and sniper." },
            { title: "Lighting", text: "Light punches holes through the darkness, occasionally revealing things not visible in the dark." },
            { title: "Player/Enemy State-machines", text: "State machines control player and enemy behavior." },
        ],
        screenshots: [
            { src: "images/imperfect-defect/title.png", caption: "Title screen" },
            { src: "images/imperfect-defect/tutorial.png", caption: "The tutorial" },
            { src: "images/imperfect-defect/controls.png", caption: "Learning the controls" },
        ],
    },
];
