"use client";

import { Button, Flex, Space, Table } from "antd";
import type { TableProps } from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
}

const columns: TableProps<DataType>["columns"] = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Age",
    dataIndex: "age",
    key: "age",
  },
  {
    title: "Address",
    dataIndex: "address",
    key: "address",
  },
  {
    title: "Action",
    key: "action",
    render: (_, record) => (
      <Space size="middle" style={{ flexWrap: "wrap" }}>
        <Button
          type="primary"
          icon={<EditOutlined />}
          onClick={() => handleEdit(record)}
        >
          Edit
        </Button>
        <Button
          type="primary"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleDelete(record)}
        >
          Delete
        </Button>
      </Space>
    ),
  },
];

const data: DataType[] = [
  {
    key: "1",
    name: "John Brown",
    age: 32,
    address: "New York No. 1 Lake Park",
  },
  {
    key: "2",
    name: "Jim Green",
    age: 42,
    address: "London No. 1 Lake Park",
  },
  {
    key: "3",
    name: "Joe Black",
    age: 32,
    address: "Sydney No. 1 Lake Park",
  },
];

const handleEdit = (record: DataType) => {
  console.log("Edit:", record);
};

const handleDelete = (record: DataType) => {
  console.log("Delete:", record);
};

export default function MainTable() {
  return (
    <Flex vertical>
      <Flex justify="center" style={{ marginTop: 20 }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          style={{ maxWidth: 100 }}
        >
          add line
        </Button>
      </Flex>
      <Table<DataType>
        columns={columns}
        dataSource={data}
        style={{ margin: 20 }}
      />
    </Flex>
  );
}
