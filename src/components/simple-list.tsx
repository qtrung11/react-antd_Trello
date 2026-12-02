import { Card, Tooltip, Button, Popconfirm } from 'antd';
import type { PopconfirmProps } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

import SimpleCard from './simple-card';
import { Draggable, Droppable } from 'react-beautiful-dnd';
import type { ICardData, IListData } from '../types/todo';
import { useTodoContext } from '../contexts/todo.context';


interface SimpleListProps {
  listItem: IListData,
  cards: ICardData[],
  index: number
}

export default function SimpleList({ listItem, index, cards }: SimpleListProps) {
  const { toggleOpenAddCardModal } = useTodoContext();

  const confirmDelete: PopconfirmProps['onConfirm'] = (e) => {
    console.log(e);
  };

  const cancel: PopconfirmProps['onCancel'] = (e) => {
    console.log(e);
  };

  return (
    <Draggable draggableId={String(listItem.id)} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <Droppable droppableId={String(listItem.id)} direction='vertical' type="CARD">
            {(provided, snapshot) => (
              <Card 
                title={listItem.title}
                className="cardList mr-5"
                extra={
                  <>
                    <Tooltip title="Add to card" >
                      <Button shape="circle" icon={<PlusOutlined />} className="mr-5" onClick={() => toggleOpenAddCardModal(listItem.id)} />
                    </Tooltip>

                    <Popconfirm
                      title="Delete the list"
                      description="Are you sure to delete this list?"
                      onConfirm={confirmDelete}
                      onCancel={cancel}
                      okText="Yes"
                      cancelText="No"
                    >
                      <Tooltip title="Delete">
                        <Button shape="circle" icon={<DeleteOutlined />} />
                      </Tooltip>
                    </Popconfirm>
                    
                  </>
                } 
              >
                <div
                  ref={provided.innerRef}
                  // style={{ backgroundColor: snapshot.isDraggingOver ? 'blue' : 'grey' }}
                  {...provided.droppableProps}
                >
                  {cards.map((card, cardIndex) => (
                    <SimpleCard 
                      key={card.id}
                      card={card}
                      index={cardIndex}
                    />
                  ))}
                  {provided.placeholder}
                </div>
              </Card>
              
            )}
          </Droppable>
        </div>
      )}
    </Draggable>
    
  )
}