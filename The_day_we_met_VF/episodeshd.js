const episodes = [
    // Ne rien mettre dans le contenu d'une variable s'il n'y a aucune information à lui attribuer !
    // Sinon la page va charger du vide en boucle et risque de faire planter l'ordi ou téléphone du lecteur
    {
    value: '03-35.png',
    text: "Épilogue",
    description: 'The day we met chaptre 3 épilogue',
    preview: '',
    url: ['03-35.png'],
    multi: false
    },
    {
    value: '03-34.png',
    text: "Page 34",
    description: 'The day we met chaptre 3 Page 34',
    preview: '',
    url: ['03-34.png'],
    multi: false
    },
    //{ value: '', text: '/\\ Saison 3 /\\', description: 'The day we met Chapitre 3', disabled: true }, 
    { value: '', text: '/\\ Chapitre 3 /\\', description: 'The day we met Chapitre 3', disabled: true }, 
    {
    value: '02-29.png',
    text: "Page 29",
    description: 'The day we met chaptre 2 Page 29',
    preview: 'preview/chap02/02-029 preview.png',
    url: ['02-29.png'],
    multi: false
    },
    {
    value: '02-28.png',
    text: "Page 28",
    description: 'The day we met chaptre 2 Page 28',
    preview: 'preview/chap02/02-028 preview.png',
    url: ['02-28.png'],
    multi: false
    },
    {
    value: '02-27.png',
    text: "Page 27",
    description: 'The day we met chaptre 2 Page 27',
    preview: 'preview/chap02/02-027 preview.png',
    url: ['02-27.png'],
    multi: false
    },
    {
    value: '02-26F.png',
    text: "Page 26",
    description: 'The day we met chaptre 2 Page 26',
    preview: 'preview/chap02/02-026 preview.png',
    url: ['02-26.png'],
    multi: false
    },
    {
    value: '02-25.png',
    text: "Page 25",
    description: 'The day we met chaptre 2 Page 25',
    preview: 'preview/chap02/02-025 preview.png',
    url: ['02-25.png'],
    multi: false
    },
    {
    value: '02-24.png',
    text: "Page 24",
    description: 'The day we met chaptre 2 Page 24',
    preview: 'preview/chap02/02-024 preview.png',
    url: ['02-24.png'],
    multi: false
     },
    {
    value: '02-23.png',
    text: "Page 23",
    description: 'The day we met chaptre 2 Page 23',
    preview: 'preview/chap02/02-023 preview.png',
    url: ['02-23.png'],
    multi: false
    },
    {
    value: '02-22.png',
    text: "Page 22",
    description: 'The day we met chaptre 2 Page 22',
    preview: 'preview/chap02/02-022 preview.png',
    url: ['02-22.png'],
    multi: false
    },
    {
    value: '02-21.png',
    text: "Page 21",
    description: 'The day we met chaptre 2 Page 21',
    preview: 'preview/chap02/02-021 preview.png',
    url: ['02-21.png'],
    multi: false
    },    
    {
    value: '02-020.png',
    text: "Page 20",
    description: 'The day we met chaptre 2 Page 20',
    preview: 'preview/chap02/02-020 preview.png',
    url: ['02-020.png'],
    multi: false
    },
    {
    value: '02-019.png',
    text: "Page 19",
    description: 'The day we met chaptre 2 Page 19',
    preview: 'preview/chap02/02-019 preview.png',
    url: ['02-019.png'],
    multi: false
    },
    {
    value: '02-018.png',
    text: "Page 18",
    description: 'The day we met chaptre 2 Page 18',
    preview: 'preview/chap02/02-018 preview.png',
    url: ['02-018.png'],
    multi: false
    },
    {
    value: '02-017.png',
    text: "Page 17",
    description: 'The day we met chaptre 2 Page 17',
    preview: 'preview/chap02/02-017 preview.png',
    url: ['02-017.png'],
    multi: false
    },
    {
    value: '02-016.png',
    text: "Page 16",
    description: 'The day we met chaptre 2 Page 16',
    preview: 'preview/chap02/02-016 preview.png',
    url: ['02-016.png'],
    multi: false
    },
    {
    value: '02-015.png',
    text: "Page 15",
    description: 'The day we met chaptre 2 Page 15',
    preview: 'preview/chap02/02-015 preview.png',
    url: ['02-015.png'],
    multi: false
    },
    {
    value: '02-014.png',
    text: "Page 14",
    description: 'The day we met chaptre 2 Page 14',
    preview: 'preview/chap02/02-014 preview.png',
    url: ['02-014.png'],
    multi: false
    },
    {
    value: '02-013.png',
    text: "Page 13",
    description: 'The day we met chaptre 2 Page 13',
    preview: 'preview/chap02/02-013 preview.png',
    url: ['02-013.png'],
    multi: false
    },
    {
    value: '02-012.png',
    text: "Page 12",
    description: 'The day we met chaptre 2 Page 12',
    preview: 'preview/chap02/02-012 preview.png',
    url: ['02-012.png'],
    multi: false
    },
    {
    value: '11.png',
    text: "Page 11",
    description: 'The day we met chaptre 2 Page 11',
    preview: 'preview/chap02/02-011 preview.png',
    url: ['02-011.png'],
    multi: false
    },
    {
    value: '02-010.png',
    text: "Page 10",
    description: 'The day we met chaptre 2 Page 10',
    preview: 'preview/chap02/02-010 preview.png',
    url: ['02-010.png'],
    multi: false
    },
    {
    value: '02-09.png',
    text: "Page 9",
    description: 'The day we met chaptre 2 Page 9',
    preview: 'preview/chap02/02-09 preview.png',
    url: ['02-09.png'],
    multi: false
    },
    {
    value: '02-08.png',
    text: "Page 8",
    description: 'The day we met chaptre 2 Page 8',
    preview: 'preview/chap02/02-08 preview.png',
    url: ['02-08.png'],
    multi: false
    },
    {
    value: '02-07.png',
    text: "Page 7",
    description: 'The day we met chaptre 2 Page 7',
    preview: 'preview/chap02/02-07 preview.png',
    url: ['02-07.png'],
    multi: false
    },
    {
    value: '02-06.png',
    text: "Page 6",
    description: 'The day we met chaptre 2 Page 6',
    preview: 'preview/chap02/02-06 preview.png',
    url: ['02-06.png'],
    multi: false
    },
    {
    value: '02-05.png',
    text: "Page 5",
    description: 'The day we met chaptre 2 Page 5',
    preview: 'preview/chap02/02-05 preview.png',
    url: ['02-05.png'],
    multi: false
    },
    {
    value: '02-04.png',
    text: "Page 4",
    description: 'The day we met chaptre 2 Page 4',
    preview: 'preview/chap02/02-04 preview.png',
    url: ['02-04.png'],
    multi: false
    },
    {
    value: '02-03.png',
    text: "Page 3",
    description: 'The day we met chaptre 2 Page 3',
    preview: 'preview/chap02/02-03 preview.png',
    url: ['02-03.png'],
    multi: false
    },
    {
    value: '02-02.png',
    text: "Page 2",
    description: 'The day we met chaptre 2 Page 2',
    preview: 'preview/chap02/02-02 preview.png',
    url: ['02-02.png'],
    multi: false
    },
    {
    value: '02-01.jpg',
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
