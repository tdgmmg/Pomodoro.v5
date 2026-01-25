import { tasks } from './tasks.js';
import { supplies } from './supplies.js';

const PREDEFINED_ROUTINES = [
    // DAILY ROUTINES
        {
        id: 'Restart',
        name: 'Restart',
        displayName: 'Restart',
        frequency: 'monthly',
        schedule: { type: 'monthly', weekOfMonth: 6, dayOfWeek: 6 }, //test
        tasks: [
            'Shut Down Browsers/Applications',

            'Open Necessary Project Tab',
            'Update Focus List',
            'Trigger Update/Audit',
            'Affirmations/Goals',
            'Productive Procrastination Selected'
        ],
        supplies: [
            'https://tdgmmg.github.io/Pomodoro.v5/'
        ]
    },
        {
        id: 'Put awayLaundry',
        name: 'Put awayLaundry',
        displayName: 'Put awayLaundry',
        frequency: 'monthly',
        schedule: { type: 'monthly', weekOfMonth: 6, dayOfWeek: 6 }, //test
        tasks: [
            'Sort clothes',
            'Restock work out bag',
            'Restock disc golf bag',
            'Hang shirts',
            'Hang pants',
            'Fold t shirts',
            'Fold underwear',
            'Fold Socks',
            'Fold Towels',
            'Put Away Sorting boxes',
            'Restore Hamper',
            'Restore Laundry Basket',
            'Put Dry Cleaning in the car',
            'Fill out clothes restock'
        ],
        supplies: [
            'Hangers',
            'Gym Bags',
            'DG Bag',
            'Sorting Baskets',
            'packing cubes'
        ]
    },
        {
        id: 'KickStart',
        name: 'KickStart',
        displayName: 'KickStart',
        frequency: 'monthly',
        schedule: { type: 'monthly', weekOfMonth: 6, dayOfWeek: 6 }, //test
        tasks: [
            'hype song/ video',
            'stealth ab games',
            'gorilla bow',
            'jump rope',
            'gratitudes/affirmations',
            'goals',
            'quick dump'
        ],
        supplies: [
            'Timer',
            'dump standby',
            'clear intake table',
            'clear work areas',
            'create environment'
        ]
    },
    {
        id: 'morning_routine',
        name: 'Morning Routine',
        displayName: 'Morning Routine',
        frequency: 'daily',
        schedule: { type: 'daily', time: 'morning' },
        tasks: [
            'Make beds',
            'De-clutter bedrooms',
            'De-clutter bathrooms'
        ],
        supplies: [
            'Laundry basket',
            'Storage bins'
        ]
    },
    {
        id: 'evening_routine',
        name: 'Evening Routine',
        displayName: 'Evening Routine',
        frequency: 'daily',
        schedule: { type: 'daily', time: 'evening' },
        tasks: [
            'De-clutter living areas',
            'Quick sweep or mop in kitchen',
            'Wipe down kitchen counters and table',
            'Do the dishes',
            'Take out trash'
        ],
        supplies: [
            'Broom',
            'Mop',
            'All-purpose cleaner',
            'Dish soap',
            'Sponge',
            'Trash bags'
        ]
    },
    
    // WEEKLY ROUTINES
    {
        id: 'monday_vacuum_mop',
        name: 'Monday - Vacuum/Mop Floors',
        displayName: 'Vacuum/Mop Floors',
        frequency: 'weekly',
        schedule: { type: 'weekly', dayOfWeek: 1 }, // 1 = Monday
        tasks: [
            'Vacuum all carpeted areas',
            'Move furniture to vacuum underneath',
            'Mop hard floors',
            'Clean mop and vacuum filter'
        ],
        supplies: [
            'Vacuum cleaner',
            'Mop',
            'Floor cleaner',
            'Microfiber cloths'
        ]
    },
    {
        id: 'tuesday_monthly_chore',
        name: 'Tuesday - Monthly Chore',
        displayName: 'Monthly Chore',
        frequency: 'weekly',
        schedule: { type: 'weekly', dayOfWeek: 2 }, // 2 = Tuesday
        description: 'Rotates based on which week of the month (1st-4th)',
        tasks: [
            'See monthly routines (1st-4th)'
        ],
        supplies: [
            'See monthly routine supplies'
        ]
    },
    {
        id: 'wednesday_dust',
        name: 'Wednesday - Dust',
        displayName: 'Dust',
        frequency: 'weekly',
        schedule: { type: 'weekly', dayOfWeek: 3 }, // 3 = Wednesday
        tasks: [
            'Dust all surfaces and shelves',
            'Dust furniture',
            'Dust ceiling fans',
            'Dust light fixtures',
            'Dust baseboards'
        ],
        supplies: [
            'Duster',
            'Microfiber cloths',
            'Furniture polish',
            'Step stool'
        ]
    },
    {
        id: 'thursday_bathrooms',
        name: 'Thursday - Bathrooms',
        displayName: 'Bathrooms',
        frequency: 'weekly',
        schedule: { type: 'weekly', dayOfWeek: 4 }, // 4 = Thursday
        tasks: [
            'Clean toilets',
            'Scrub sinks and counters',
            'Clean mirrors',
            'Scrub tub/shower',
            'Mop bathroom floors',
            'Empty trash'
        ],
        supplies: [
            'Toilet cleaner',
            'Toilet brush',
            'All-purpose cleaner',
            'Glass cleaner',
            'Scrub brush',
            'Sponges',
            'Disinfectant',
            'Microfiber cloths',
            'Mop',
            'Rubber gloves'
        ]
    },
    {
        id: 'friday_laundry',
        name: 'Friday - Laundry',
        displayName: 'Laundry',
        frequency: 'weekly',
        schedule: { type: 'weekly', dayOfWeek: 5 }, // 5 = Friday
        tasks: [
            'Gather dirty clothes',
            'Sort colors and whites',
            'Wash loads',
            'Dry clothes',
            'Fold laundry',
            'Put away clothes',
            'Change bed linens'
        ],
        supplies: [
            'Laundry basket',
            'Laundry detergent',
            'Fabric softener',
            'Stain remover'
        ]
    },
    {
        id: 'saturday_catchup',
        name: 'Saturday - Catch-up',
        displayName: 'Catch-up',
        frequency: 'weekly',
        schedule: { type: 'weekly', dayOfWeek: 6 }, // 6 = Saturday
        tasks: [
            'Review weekly tasks',
            'Complete any missed tasks',
            'Address areas needing extra attention'
        ],
        supplies: [
            'Various supplies as needed'
        ]
    },
    
    // MONTHLY ROUTINES (for Tuesdays)
    {
        id: 'monthly_appliances',
        name: 'Monthly - 1st Tuesday - Appliances',
        displayName: 'Appliances',
        frequency: 'monthly',
        schedule: { type: 'monthly', weekOfMonth: 1, dayOfWeek: 2 }, // 1st Tuesday
        tasks: [
            'Clean microwave inside and out',
            'Clean oven',
            'Clean refrigerator interior',
            'Remove expired items from fridge',
            'Wipe refrigerator shelves',
            'Clean dishwasher',
            'Wipe down small appliances'
        ],
        supplies: [
            'All-purpose cleaner',
            'Degreaser',
            'Baking soda',
            'White vinegar',
            'Microfiber cloths',
            'Sponges',
            'Rubber gloves'
        ]
    },
    {
        id: 'monthly_furniture_cabinets',
        name: 'Monthly - 2nd Tuesday - Furniture and Cabinets',
        displayName: 'Furniture and Cabinets',
        frequency: 'monthly',
        schedule: { type: 'monthly', weekOfMonth: 2, dayOfWeek: 2 }, // 2nd Tuesday
        tasks: [
            'Polish wood furniture',
            'Wipe down cabinet exteriors',
            'Clean under couch cushions',
            'Vacuum furniture'
        ],
        supplies: [
            'Furniture polish',
            'Wood cleaner',
            'Microfiber cloths',
            'Vacuum cleaner with attachments'
        ]
    },
    {
        id: 'monthly_wash_rugs',
        name: 'Monthly - 3rd Tuesday - Wash Rugs',
        displayName: 'Wash Rugs',
        frequency: 'monthly',
        schedule: { type: 'monthly', weekOfMonth: 3, dayOfWeek: 2 }, // 3rd Tuesday
        tasks: [
            'Gather bath mats',
            'Collect throw rugs',
            'Remove shower curtain/liner',
            'Wash all items',
            'Dry and replace'
        ],
        supplies: [
            'Laundry detergent',
            'Washing machine',
            'Dryer'
        ]
    },
    {
        id: 'monthly_yearly_chore',
        name: 'Monthly - 4th Tuesday - Yearly Chore',
        displayName: 'Yearly Chore',
        frequency: 'monthly',
        schedule: { type: 'monthly', weekOfMonth: 4, dayOfWeek: 2 }, // 4th Tuesday
        description: 'Rotates based on current month',
        tasks: [
            'See yearly routines'
        ],
        supplies: [
            'See yearly routine supplies'
        ]
    },
    
    // YEARLY ROUTINES (for 4th Tuesday of specific months)
    {
        id: 'january_kitchen_cabinets',
        name: 'January - Kitchen Cabinets/Drawers',
        displayName: 'Kitchen Cabinets/Drawers',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 1, weekOfMonth: 4, dayOfWeek: 2 }, // January, 4th Tuesday
        tasks: [
            'Empty kitchen cabinets',
            'Wipe cabinet interiors',
            'Wipe drawer interiors',
            'Reorganize contents',
            'Replace shelf liner if needed'
        ],
        supplies: [
            'All-purpose cleaner',
            'Microfiber cloths',
            'Shelf liner (optional)',
            'Storage containers'
        ]
    },
    {
        id: 'february_organize_closets',
        name: 'February - Organize Closets/Pantry',
        displayName: 'Organize Closets/Pantry',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 2, weekOfMonth: 4, dayOfWeek: 2 }, // February, 4th Tuesday
        tasks: [
            'Sort through clothes',
            'Set aside items to donate',
            'Organize remaining clothes',
            'Organize pantry',
            'Check expiration dates',
            'Wipe pantry shelves'
        ],
        supplies: [
            'Storage bins',
            'Trash bags',
            'Donation bags',
            'All-purpose cleaner',
            'Microfiber cloths'
        ]
    },
    {
        id: 'march_bathroom_cabinets',
        name: 'March - Bathroom Cabinets/Drawers',
        displayName: 'Bathroom Cabinets/Drawers',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 3, weekOfMonth: 4, dayOfWeek: 2 }, // March, 4th Tuesday
        tasks: [
            'Empty bathroom cabinets',
            'Wipe cabinet interiors',
            'Wipe drawer interiors',
            'Dispose of expired products',
            'Reorganize contents'
        ],
        supplies: [
            'All-purpose cleaner',
            'Disinfectant',
            'Microfiber cloths',
            'Trash bags'
        ]
    },
    {
        id: 'april_carport_garage',
        name: 'April - Carport/Garage',
        displayName: 'Carport/Garage',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 4, weekOfMonth: 4, dayOfWeek: 2 }, // April, 4th Tuesday
        tasks: [
            'Sweep floor',
            'Organize tools',
            'Organize stored items',
            'Dispose of unnecessary items',
            'Wipe down surfaces'
        ],
        supplies: [
            'Broom',
            'Trash bags',
            'Storage bins',
            'All-purpose cleaner',
            'Microfiber cloths'
        ]
    },
    {
        id: 'may_outside_house',
        name: 'May - Outside of House',
        displayName: 'Outside of House',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 5, weekOfMonth: 4, dayOfWeek: 2 }, // May, 4th Tuesday
        tasks: [
            'Wash exterior windows',
            'Clean gutters',
            'Remove debris from gutters',
            'Power wash siding',
            'Power wash deck/porch'
        ],
        supplies: [
            'Ladder',
            'Gutter scoop',
            'Pressure washer or hose',
            'Window cleaner',
            'Bucket',
            'Sponge'
        ]
    },
    {
        id: 'june_walls_moldings_doors',
        name: 'June - Walls, Moldings, Doors',
        displayName: 'Walls, Moldings, Doors',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 6, weekOfMonth: 4, dayOfWeek: 2 }, // June, 4th Tuesday
        tasks: [
            'Wipe down walls',
            'Clean baseboards',
            'Wipe door frames',
            'Wipe doors',
            'Clean light switches'
        ],
        supplies: [
            'All-purpose cleaner',
            'Magic eraser',
            'Microfiber cloths',
            'Step stool',
            'Bucket'
        ]
    },
    {
        id: 'july_shampoo_carpet',
        name: 'July - Shampoo Carpet',
        displayName: 'Shampoo Carpet',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 7, weekOfMonth: 4, dayOfWeek: 2 }, // July, 4th Tuesday
        tasks: [
            'Vacuum carpets thoroughly',
            'Move furniture',
            'Pre-treat stains',
            'Shampoo carpets',
            'Allow to dry',
            'Replace furniture'
        ],
        supplies: [
            'Vacuum cleaner',
            'Carpet shampooer',
            'Carpet cleaning solution',
            'Stain remover',
            'Fans (for drying)'
        ]
    },
    {
        id: 'august_windows_sills',
        name: 'August - Windows/Window Sills',
        displayName: 'Windows/Window Sills',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 8, weekOfMonth: 4, dayOfWeek: 2 }, // August, 4th Tuesday
        tasks: [
            'Clean interior windows',
            'Clean window sills',
            'Clean window tracks',
            'Vacuum window tracks first'
        ],
        supplies: [
            'Glass cleaner',
            'Microfiber cloths',
            'Vacuum with brush attachment',
            'Old toothbrush',
            'Paper towels'
        ]
    },
    {
        id: 'september_blinds_treatments',
        name: 'September - Blinds/Window Treatments',
        displayName: 'Blinds/Window Treatments',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 9, weekOfMonth: 4, dayOfWeek: 2 }, // September, 4th Tuesday
        tasks: [
            'Dust blinds',
            'Wash blinds if needed',
            'Take down curtains',
            'Wash curtains',
            'Rehang curtains'
        ],
        supplies: [
            'Duster',
            'Microfiber cloths',
            'Vacuum with brush attachment',
            'Bathtub (for soaking blinds)',
            'All-purpose cleaner',
            'Laundry detergent'
        ]
    },
    {
        id: 'october_carport_garage',
        name: 'October - Carport/Garage',
        displayName: 'Carport/Garage',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 10, weekOfMonth: 4, dayOfWeek: 2 }, // October, 4th Tuesday
        tasks: [
            'Sweep floor',
            'Organize tools',
            'Organize stored items',
            'Dispose of unnecessary items',
            'Wipe down surfaces'
        ],
        supplies: [
            'Broom',
            'Trash bags',
            'Storage bins',
            'All-purpose cleaner',
            'Microfiber cloths'
        ]
    },
    {
        id: 'november_move_appliances',
        name: 'November - Move Refrigerator/Oven',
        displayName: 'Move Refrigerator/Oven',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 11, weekOfMonth: 4, dayOfWeek: 2 }, // November, 4th Tuesday
        tasks: [
            'Pull out refrigerator',
            'Clean behind refrigerator',
            'Clean underneath refrigerator',
            'Clean refrigerator coils',
            'Pull out oven',
            'Clean behind oven',
            'Clean underneath oven'
        ],
        supplies: [
            'Vacuum cleaner',
            'All-purpose cleaner',
            'Degreaser',
            'Appliance brush',
            'Microfiber cloths',
            'Mop'
        ]
    },
    {
        id: 'december_moldings_doors',
        name: 'December - Moldings, Doors',
        displayName: 'Moldings, Doors',
        frequency: 'yearly',
        schedule: { type: 'yearly', month: 12, weekOfMonth: 4, dayOfWeek: 2 }, // December, 4th Tuesday
        tasks: [
            'Clean baseboards',
            'Wipe door frames',
            'Wipe doors',
            'Clean crown molding',
            'Touch up any missed areas'
        ],
        supplies: [
            'All-purpose cleaner',
            'Magic eraser',
            'Microfiber cloths',
            'Step stool',
            'Ladder'
        ]
    }
];

export const routines = {
    getRoutines() {
        return PREDEFINED_ROUTINES.map(r => ({ id: r.id, name: r.name }));
    },

    loadRoutine(routineId) {
        const routine = PREDEFINED_ROUTINES.find(r => r.id === routineId);
        if (!routine) {
            console.warn(`Routine ${routineId} not found`);
            return;
        }

        // Clear existing
        tasks.clearTasks();
        supplies.clearSupplies();

        // Populate
        routine.tasks.forEach(t => tasks.addTask(t));
        routine.supplies.forEach(s => supplies.addSupply(s));

        console.log(`Loaded routine: ${routine.name}`);
    },

    // Helper function to get routines for a specific date
    getRoutinesForDate(date = new Date()) {
        const dayOfWeek = date.getDay() || 7; // Convert Sunday (0) to 7, keep 1-6
        const month = date.getMonth() + 1; // 1-12
        const weekOfMonth = Math.ceil(date.getDate() / 7); // 1-5
        
        return PREDEFINED_ROUTINES.filter(routine => {
            const schedule = routine.schedule;
            
            if (schedule.type === 'daily') {
                return true;
            }
            
            if (schedule.type === 'weekly') {
                return schedule.dayOfWeek === dayOfWeek;
            }
            
            if (schedule.type === 'monthly') {
                return schedule.dayOfWeek === dayOfWeek && 
                       schedule.weekOfMonth === weekOfMonth;
            }
            
            if (schedule.type === 'yearly') {
                return schedule.month === month && 
                       schedule.dayOfWeek === dayOfWeek && 
                       schedule.weekOfMonth === weekOfMonth;
            }
            
            return false;
        });
    },

    // Helper function to get routines by frequency
    getRoutinesByFrequency(frequency) {
        return PREDEFINED_ROUTINES.filter(r => r.frequency === frequency);
    },

    // Helper function to get the week of the month (1-5)
    getWeekOfMonth(date = new Date()) {
        return Math.ceil(date.getDate() / 7);
    }
};
