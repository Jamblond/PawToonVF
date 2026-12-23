const episodes = [
    // Ne rien mettre dans le contenu d'une variable s'il n'y a aucune information à lui attribuer !
    // Sinon la page va charger du vide en boucle et risque de faire planter l'ordi ou téléphone du lecteur
    {
    value: '35',
    text: "Épilogue",
    description: 'The day we met chaptre 3 épilogue',
    preview: '',
    url: ['03-35.webp'],
    multi: false
    },
    {
    value: '34',
    text: "Page 34",
    description: 'The day we met chaptre 3 Page 34',
    preview: '',
    url: ['03-34.webp'],
    multi: false
    },
    {
    value: '33',
    text: "Page 33",
    description: 'The day we met chaptre 3 Page 33',
    preview: '',
    url: ['03-33.webp'],
    multi: false
    },
    {
    value: '32',
    text: "Page 32",
    description: 'The day we met chaptre 3 Page 32',
    preview: '',
    url: ['03-32.webp'],
    multi: false
    },
    {
    value: '31',
    text: "Page 31",
    description: 'The day we met chaptre 3 Page 31',
    preview: '',
    url: ['03-31.webp'],
    multi: false
    },
    //{ value: '', text: '/\\ Saison 3 /\\', description: 'The day we met Chapitre 3', disabled: true }, 
    { value: '', text: '/\\ Chapitre 3 /\\', description: 'The day we met Chapitre 3', disabled: true }, 
    {
    value: '29',
    text: "Page 29",
    description: 'The day we met chaptre 2 Page 29',
    preview: 'preview/chap02/02-029 preview.webp',
    url: ['02-29.webp'],
    multi: false
    },
    {
    value: '28',
    text: "Page 28",
    description: 'The day we met chaptre 2 Page 28',
    preview: 'preview/chap02/02-028 preview.webp',
    url: ['02-28.webp'],
    multi: false
    },
    {
    value: '27',
    text: "Page 27",
    description: 'The day we met chaptre 2 Page 27',
    preview: 'preview/chap02/02-027 preview.webp',
    url: ['02-27.webp'],
    multi: false
    },
    {
    value: '26',
    text: "Page 26",
    description: 'The day we met chaptre 2 Page 26',
    preview: 'preview/chap02/02-026 preview.webp',
    url: ['02-26.webp'],
    multi: false
    },
    {
    value: '25',
    text: "Page 25",
    description: 'The day we met chaptre 2 Page 25',
    preview: 'preview/chap02/02-025 preview.webp',
    url: ['02-25.webp'],
    multi: false
    },
    {
    value: '24',
    text: "Page 24",
    description: 'The day we met chaptre 2 Page 24',
    preview: 'preview/chap02/02-024 preview.webp',
    url: ['02-24.webp'],
    multi: false
     },
    {
    value: '23',
    text: "Page 23",
    description: 'The day we met chaptre 2 Page 23',
    preview: 'preview/chap02/02-023 preview.webp',
    url: ['02-23.webp'],
    multi: false
    },
    {
    value: '22',
    text: "Page 22",
    description: 'The day we met chaptre 2 Page 22',
    preview: 'preview/chap02/02-022 preview.webp',
    url: ['02-22.webp'],
    multi: false
    },
    {
    value: '21',
    text: "Page 21",
    description: 'The day we met chaptre 2 Page 21',
    preview: 'preview/chap02/02-021 preview.webp',
    url: ['02-21.webp'],
    multi: false
    },    
    {
    value: '20',
    text: "Page 20",
    description: 'The day we met chaptre 2 Page 20',
    preview: 'preview/chap02/02-020 preview.webp',
    url: ['02-020.webp'],
    multi: false
    },
    {
    value: '19',
    text: "Page 19",
    description: 'The day we met chaptre 2 Page 19',
    preview: 'preview/chap02/02-019 preview.webp',
    url: ['02-019.webp'],
    multi: false
    },
    {
    value: '18',
    text: "Page 18",
    description: 'The day we met chaptre 2 Page 18',
    preview: 'preview/chap02/02-018 preview.webp',
    url: ['02-018.webp'],
    multi: false
    },
    {
    value: '17',
    text: "Page 17",
    description: 'The day we met chaptre 2 Page 17',
    preview: 'preview/chap02/02-017 preview.webp',
    url: ['02-017.webp'],
    multi: false
    },
    {
    value: '16',
    text: "Page 16",
    description: 'The day we met chaptre 2 Page 16',
    preview: 'preview/chap02/02-016 preview.webp',
    url: ['02-016.webp'],
    multi: false
    },
    {
    value: '15',
    text: "Page 15",
    description: 'The day we met chaptre 2 Page 15',
    preview: 'preview/chap02/02-015 preview.webp',
    url: ['02-015.webp'],
    multi: false
    },
    {
    value: '14',
    text: "Page 14",
    description: 'The day we met chaptre 2 Page 14',
    preview: 'preview/chap02/02-014 preview.webp',
    url: ['02-014.webp'],
    multi: false
    },
    {
    value: '13',
    text: "Page 13",
    description: 'The day we met chaptre 2 Page 13',
    preview: 'preview/chap02/02-013 preview.webp',
    url: ['02-013.webp'],
    multi: false
    },
    {
    value: '12',
    text: "Page 12",
    description: 'The day we met chaptre 2 Page 12',
    preview: 'preview/chap02/02-012 preview.webp',
    url: ['02-012.webp'],
    multi: false
    },
    {
    value: '11',
    text: "Page 11",
    description: 'The day we met chaptre 2 Page 11',
    preview: 'preview/chap02/02-011 preview.webp',
    url: ['02-011.webp'],
    multi: false
    },
    {
    value: '10',
    text: "Page 10",
    description: 'The day we met chaptre 2 Page 10',
    preview: 'preview/chap02/02-010 preview.webp',
    url: ['02-010.webp'],
    multi: false
    },
    {
    value: '09',
    text: "Page 9",
    description: 'The day we met chaptre 2 Page 9',
    preview: 'preview/chap02/02-09 preview.webp',
    url: ['02-09.webp'],
    multi: false
    },
    {
    value: '08',
    text: "Page 8",
    description: 'The day we met chaptre 2 Page 8',
    preview: 'preview/chap02/02-08 preview.webp',
    url: ['02-08.webp'],
    multi: false
    },
    {
    value: '07',
    text: "Page 7",
    description: 'The day we met chaptre 2 Page 7',
    preview: 'preview/chap02/02-07 preview.webp',
    url: ['02-07.webp'],
    multi: false
    },
    {
    value: '06',
    text: "Page 6",
    description: 'The day we met chaptre 2 Page 6',
    preview: 'preview/chap02/02-06 preview.webp',
    url: ['02-06.webp'],
    multi: false
    },
    {
    value: '05',
    text: "Page 5",
    description: 'The day we met chaptre 2 Page 5',
    preview: 'preview/chap02/02-05 preview.webp',
    url: ['02-05.webp'],
    multi: false
    },
    {
    value: '04',
    text: "Page 4",
    description: 'The day we met chaptre 2 Page 4',
    preview: 'preview/chap02/02-04 preview.webp',
    url: ['02-04.webp'],
    multi: false
    },
    {
    value: '03',
    text: "Page 3",
    description: 'The day we met chaptre 2 Page 3',
    preview: 'preview/chap02/02-03 preview.webp',
    url: ['02-03.webp'],
    multi: false
    },
    {
    value: '02',
    text: "Page 2",
    description: 'The day we met chaptre 2 Page 2',
    preview: 'preview/chap02/02-02 preview.webp',
    url: ['02-02.webp'],
    multi: false
    },
    {
    value: '01',
    text: "Page 1",
    description: 'The day we met chaptre 2 Page 1',
    preview: 'preview/chap02/02-01 preview.jpg',
    url: ['02-01.jpg'],
    multi: false
    },
    { value: '', text: '/\\ Chapitre 2 /\\', description: 'The day we met Chapitre 2', disabled: true }, 
    // { value: '', text: '/\\ Saison 2 /\\', description: 'The day we met Chapitre 2', disabled: true }, 
    
    
    {
    value: '017.png',
    text: "Page 17",
    description: 'The day we met chaptre 1 Page 17',
    preview: 'preview/017-preview.png',
    url: ['017.png'],
    multi: false
    },
    {
    value: '016.png',
    text: "Page 16",
    description: 'The day we met chaptre 1 Page 16',
    preview: 'preview/016-preview.png',
    url: ['016.png'],
    multi: false
    },
    {
    value: '015.png',
    text: "Page 15",
    description: 'The day we met chaptre 1 Page 15',
    preview: 'preview/015-preview.png',
    url: ['015.png'],
    multi: false
    },
    {
    value: '014.png',
    text: "Page 14",
    description: 'The day we met chaptre 1 Page 14',
    preview: 'preview/014-preview.png',
    url: ['014.png'],
    multi: false
    },
    {
    value: '013.png',
    text: "Page 13",
    description: 'The day we met chaptre 1 Page 13',
    preview: 'preview/013-preview.png',
    url: ['013.png'],
    multi: false
    },
    {
    value: '012.png',
    text: "Page 12",
    description: 'The day we met chaptre 1 Page 12',
    preview: 'preview/012-preview.png',
    url: ['012.png'],
    multi: false
    },
    {
    value: '011.png',
    text: "Page 11",
    description: 'The day we met chaptre 1 Page 11',
    preview: 'preview/011-preview.png',
    url: ['011.png'],
    multi: false
    },
    {
    value: '010.png',
    text: "Page 10",
    description: 'The day we met chaptre 1 Page 10',
    preview: 'preview/010-preview.png',
    url: ['010.png'],
    multi: false
    },
    {
    value: '09.png',
    text: "Page 9",
    description: 'The day we met chaptre 1 Page 9',
    preview: 'preview/09-preview.png',
    url: ['09.png'],
    multi: false
    },
    {
    value: '08.png',
    text: "Page 8",
    description: 'The day we met chaptre 1 Page 8',
    preview: 'preview/08-preview.png',
    url: ['08.png'],
    multi: false
    },
    {
    value: '07.png',
    text: "Page 7",
    description: 'The day we met chaptre 1 Page 7',
    preview: 'preview/07-preview.png',
    url: ['07.png'],
    multi: false
    },
    {
    value: '06.png',
    text: "Page 6",
    description: 'The day we met chaptre 1 Page 6',
    preview: 'preview/06-preview.png',
    url: ['06.png'],
    multi: false
    },
    {
    value: '05.png',
    text: "Page 5",
    description: 'The day we met chaptre 1 Page 5',
    preview: 'preview/05-preview.png',
    url: ['05.png'],
    multi: false
    },
    {
    value: '04.png',
    text: "Page 4",
    description: 'The day we met chaptre 1 Page 4',
    preview: 'preview/04-preview.png',
    url: ['04.png'],
    multi: false
    },
    {
    value: '03.png',
    text: "Page 3",
    description: 'The day we met chaptre 1 Page 3',
    preview: 'preview/03-preview.png',
    url: ['03.png'],
    multi: false
    },
    {
    value: '02.png',
    text: "Page 2",
    description: 'The day we met chaptre 1 Page 2',
    preview: 'preview/02-preview.png',
    url: ['02.png'],
    multi: false
    },
        {
    value: '01.png',
    text: "Page 1",
    description: 'The day we met chaptre 1 Page 1',
    preview: 'preview/01-preview.png',
    url: ['01.png'],
    multi: false
    },
    { value: '', text: '/\\ Chapitre 1 /\\', description: 'The day we met Chapitre 1', disabled: true }, 
    // { value: '', text: '/\\ Saison 1 /\\', description: 'The day we met Chapitre 1', disabled: true }, 
];
