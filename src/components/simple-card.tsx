import { Card, Avatar } from 'antd';
import { EditOutlined, SettingOutlined, DeleteOutlined } from '@ant-design/icons';
import { Draggable } from 'react-beautiful-dnd';
import type { ICardData } from '../mocks/data';

const { Meta } = Card;

interface CardProps {
  card: ICardData,
  index: number
}

export default function SimpleCard({ card, index }: CardProps) {
  return (
    <Draggable draggableId={String(card.id)} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <Card
            className="mb-10"
            cover={
              <img
                draggable={false}
                alt="example"
                src="/assets/images/bear.png"
              />
            }
            actions={[
              <SettingOutlined key="setting" />,
              <EditOutlined key="edit" />,
              <DeleteOutlined key="ellipsis" />,
            ]}
          >
            <Meta
              avatar={<Avatar src="https://api.dicebear.com/10.x/lorelei/svg?seed=8" />}
              title="Card title"
              description="This is the description"
            />
          </Card>
        </div>
      )}
    </Draggable>
    
  )
}