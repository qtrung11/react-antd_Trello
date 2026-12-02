import { Form, Input, Modal } from 'antd'
import TextArea from 'antd/es/input/TextArea'
import { useTodoContext } from '../contexts/todo.context'

function AddCardModal() {
  const { isOpenAddCardModal, toggleOpenAddCardModal, addCardToList } = useTodoContext();

  return (
    <Modal
      title="Add Card"
      open={isOpenAddCardModal}
      onOk={addCardToList}
      onCancel={() => toggleOpenAddCardModal('')}
    >
      <br />
      <Form
        name="basic"
        // form={form}
        initialValues={{ status: "new" }}
        // onFinish={handleSubmit}
        autoComplete="off"
        labelCol={{ flex: "110px" }}
        labelAlign="left"
        wrapperCol={{ flex: 1 }}
      >
        <Form.Item
          label="Title"
          name="title"
          rules={[{ required: true, message: "Please input your title!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[
            { required: true, message: "Please input your description!" },
          ]}
        >
          <TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddCardModal