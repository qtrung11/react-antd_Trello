import React from 'react';
import type { IBoard } from '../types/todo';
import { board } from '../mocks/data';
import type { DropResult } from 'react-beautiful-dnd';
import { notification } from 'antd';


interface TodoContextProps {
  dataSource: IBoard,
  isOpenAddCardModal: boolean,
  toggleOpenAddCardModal: (listId?: string) => void;
  addCardToList: () => void;
  onDragEnd: (result: DropResult) => void
}

export const TodoContext = React.createContext<TodoContextProps | undefined>(undefined);

export const TodoProvider = ({ children }: React.PropsWithChildren) => {
  const [dataSource, setDataSource] = React.useState<IBoard>(board);
  const [isOpenAddCardModal, setIsOpenAddCardModal] = React.useState(false);
  const [listIdSelected, setListIdSelected] = React.useState('');
  const [api, contextHolder] = notification.useNotification();

  const onDragEnd = (result: DropResult) => {
    /*...*/
    console.log('onDragEnd: ', result);
    const { type, source, destination, draggableId } = result;

    if (destination === null) return;

    const { index: sourceIndex, droppableId: sourceDroppableId } = source;
    const { index: destinationIndex, droppableId: destinationDroppableId } = destination || {};

    if (destinationIndex === undefined) return;

    // TODO: move list
    if (type === 'LIST') {
      // update state ....
      return;
    }

    // drag & drop card same list
    if (sourceDroppableId === destinationDroppableId) {
      setDataSource(prevState => {
        const newCards = prevState.lists[sourceDroppableId].cards;
        newCards.splice(sourceIndex, 1); // delete source item
        newCards.splice(destinationIndex, 0, draggableId); // add item
        return {
          ...prevState,
          lists: {
            ...prevState.lists,
            [sourceDroppableId]: {
              ...prevState.lists[sourceDroppableId],
              cards: newCards
            }
          }
        }
      });
      return;
    }

    // TODO: move card different list
  };

  const toggleOpenAddCardModal = (listId = '') => {
    setIsOpenAddCardModal(prevState => !prevState);
    setListIdSelected(listId)
  }

  const addCardToList = () => {
    console.log("addCardToList: ", listIdSelected);

    // wait call api -> sucess -> show notification
    toggleOpenAddCardModal()

    setTimeout(() => {
      api.success({
        title: `Success`,
        description: 'Added card successfully',
        placement: 'topRight',
      });
    }, 1000)
  }

  return (
    <TodoContext.Provider
      value={{
        // states
        dataSource,
        isOpenAddCardModal,

        // actions
        toggleOpenAddCardModal,
        addCardToList,
        onDragEnd
      }}
    >
      {children}

      {/* Notification holder */}
      {contextHolder}
    </TodoContext.Provider>
  )
}

export const useTodoContext = () => {
  const ctx = React.useContext(TodoContext);

  if (!ctx) {
    throw new Error('useTodo must be used inside TodoProvider')
  }
  return ctx;
};