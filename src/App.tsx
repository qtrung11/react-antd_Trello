import AvatarIcon from './assets/images/avatar.png';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import SimpleList from './components/simple-list';
import { useTodoContext } from './contexts/todo.context';
import AddCardModal from './components/add-card-modal';
import { Button } from 'antd';

function App() {
  const { dataSource, onDragEnd } = useTodoContext();

  return (
    <>
      <div className="header__container">
        <div className="dashboard">
          <span
            role="img"
            aria-label="bar-chart"
            className="anticon anticon-bar-chart"
          >
            <svg
              viewBox="64 64 896 896"
              focusable="false"
              data-icon="bar-chart"
              width="1em"
              height="1em"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M888 792H200V168c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v688c0 4.4 3.6 8 8 8h752c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm-600-80h56c4.4 0 8-3.6 8-8V560c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v144c0 4.4 3.6 8 8 8zm152 0h56c4.4 0 8-3.6 8-8V384c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v320c0 4.4 3.6 8 8 8zm152 0h56c4.4 0 8-3.6 8-8V462c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v242c0 4.4 3.6 8 8 8zm152 0h56c4.4 0 8-3.6 8-8V304c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v400c0 4.4 3.6 8 8 8z" />
            </svg>
          </span>
        </div>
        <div className="header__logo" style={{ cursor: "pointer" }} />
        <div className="header__right">
          <div className="header__avatar">
            <img src={AvatarIcon} alt="Avatar" />
          </div>
        </div>
      </div>

      <main>
        <div className="container flex px-2">
          <DragDropContext
            onDragEnd={onDragEnd}
          >
            <Droppable droppableId="all-list" direction='horizontal' type="LIST">
              {(provided, snapshot) => (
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
      </main>

      <AddCardModal />
    </>
  )
}

export default App
