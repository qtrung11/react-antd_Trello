export interface IListData {
  id: string,
  title: string,
  description: string,
  cards: string[]
}

export interface ICardData {
  id: string,
  title: string,
  description: string,
}

export interface IList {
  [key: string]: IListData
}

export interface ICard {
  [key: string]: ICardData
}

export interface IBoard {
  columns: string[],
  lists: IList,
  cards: ICard
}

export const board: IBoard = {
  columns: ['list1', 'list2'],
  lists: {
    'list1': {
      id: 'list1',
      title: 'list1',
      description: '',
      cards: ['card1', 'card2']
    },
    'list2': {
      id: 'list2',
      title: 'list2',
      description: '',
      cards: ['card3']
    },
  },
  cards: {
   'card1': {
      id: 'card1',
      title: 'card1',
      description: '',
    },
    'card2': {
      id: 'card2',
      title: 'card2',
      description: '',
    },
    'card3': {
      id: 'card3',
      title: 'card3',
      description: '',
    },
  }
}



/* array
[
  {
    id: 'list1',
    title: 'list1',
    description: '',
    cards: [
      {
        id: 'card1',
        title: 'card1',
        description: '',
        avatar: '',
        background: '',
      },
      {
        id: 'card2',
        title: 'card2',
        description: '',
        avatar: '',
        background: '',
      }
    ]
  },
  {
    id: 'list2',
    title: 'list2',
    description: '',
    cards: [
      {
        id: 'card1',
        title: 'card1',
        description: '',
        avatar: '',
        background: '',
      }
    ]
  }
]

// drag list
id=list1
source=0
destination=1
array.findIndex -> find source = 0
array.splice(source, 1) -> delete 0
array.splice(destination, 0, list1) -> add list 1 in index 1

// move different card between list1, list2
id=card1
source=1 (list1)
destination=3 (list2)
array.find list -> find card1 in list1
array.splice(source, 1) -> delete 0

array.find -> find position of list destination
array.splice(destination, 0, list1) -> add list 1 in index 1
*/

/* hash map
{
  columns: ['list1', 'list2'],
  lists: {
    'list1': {
      id: 'list1',
      title: 'list1',
      description: '',
      cards: ['card1', 'card2']
    },
    'list2': {
      id: 'list2',
      title: 'list2',
      description: '',
      cards: ['card3']
    },
  },
  cards: {
   'card1': {
      id: 'card1',
      title: 'card1',
      description: '',
    },
    'card2': {
      id: 'card2',
      title: 'card2',
      description: '',
    },
    'card3': {
      id: 'card3',
      title: 'card3',
      description: '',
    },
  }

}


*/