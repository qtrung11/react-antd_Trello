import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import { Button } from 'antd';
import SimpleList from '../components/simple-list';
import { useTodoContext } from '../contexts/todo.context';
import AddCardModal from '../components/add-card-modal';

export function Board() {
  const { dataSource, onDragEnd } = useTodoContext();

  return (
    <>
      <div className="container flex px-2">
        <DragDropContext
          onDragEnd={onDragEnd}
        >
          <Droppable droppableId="all-list" direction='horizontal' type="LIST">
            {(provided) => (
              <div
                ref={provided.innerRef}
                // style={{ backgroundColor: snapshot.isDraggingOver ? 'blue' : 'grey' }}
                className='listContainer'
                {...provided.droppableProps}
              >
                {dataSource.columns.map((columnId, columnIndex) => {
                  const listItem = dataSource.lists[columnId];
                  const cards = listItem.cards.map(cardId => dataSource.cards[cardId]);
                  return (
                    <SimpleList 
                      key={listItem.id}
                      index={columnIndex}
                      cards={cards}
                      listItem={listItem}
                    />
                  )
                })}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
        <Button>Add new list</Button>
      </div>

      <AddCardModal />
    </>
  );
}