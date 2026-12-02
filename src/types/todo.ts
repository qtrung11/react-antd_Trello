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