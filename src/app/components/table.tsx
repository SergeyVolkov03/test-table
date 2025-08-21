"use client";

import { Button, Flex, Space, Table, Modal, Form, Input, Select } from "antd";
import type { TableProps } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useMemo, useState } from "react";

interface Student {
  id: string;
  name: string;
  dateOfBirth: string;
  grade: number;
}

const grades = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function MainTable() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [searchText, setSearchText] = useState("");
  const [form] = Form.useForm();

  const showModal = () => {
    setIsModalOpen(true);
  };

  const showEditModal = (student: Student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
    form.setFieldsValue({
      name: student.name,
      dateOfBirth: student.dateOfBirth,
      grade: student.grade,
    });
  };

  const onFinish = (values: Student) => {
    if (editingStudent) {
      const updatedStudents = students.map((student) =>
        student.id === editingStudent.id ? { ...student, ...values } : student
      );
      setStudents(updatedStudents);
    } else {
      const newStudent: Student = {
        id: Date.now().toString(),
        name: values.name,
        dateOfBirth: values.dateOfBirth,
        grade: values.grade,
      };
      setStudents([...students, newStudent]);
    }

    setIsModalOpen(false);
    setEditingStudent(null);
    form.resetFields();
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingStudent(null);
    form.resetFields();
  };

  const handleDelete = (record: Student) => {
    setStudents(students.filter((student) => student.id !== record.id));
  };

  const filteredStudents = useMemo(() => {
    if (!searchText) return students;

    const searchLower = searchText.toLowerCase();
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(searchLower) ||
        student.dateOfBirth.toLowerCase().includes(searchLower) ||
        student.grade.toString().includes(searchLower) ||
        new Date(student.dateOfBirth)
          .toLocaleDateString()
          .toLowerCase()
          .includes(searchLower)
    );
  }, [students, searchText]);

  const columns: TableProps<Student>["columns"] = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Date of Birth",
      dataIndex: "dateOfBirth",
      key: "dateOfBirth",
      render: (date) => new Date(date).toLocaleDateString(),
      sorter: (a, b) =>
        new Date(a.dateOfBirth).getTime() - new Date(b.dateOfBirth).getTime(),
    },
    {
      title: "Grade",
      dataIndex: "grade",
      key: "grade",
      sorter: (a, b) => a.grade - b.grade,
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle" style={{ flexWrap: "wrap" }}>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => showEditModal(record)}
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

  return (
    <Flex vertical>
      <Modal
        title={editingStudent ? "Edit Student" : "Add new Student"}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={[
          <Button key="cancel" onClick={handleCancel}>
            Cancel
          </Button>,
          <Button
            key="submit"
            type="primary"
            htmlType="submit"
            form="studentForm"
          >
            {editingStudent ? "Save" : "Add"}
          </Button>,
        ]}
      >
        <Form
          id="studentForm"
          form={form}
          layout="vertical"
          initialValues={{ grade: 1 }}
          onFinish={onFinish}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter student name" }]}
          >
            <Input placeholder="Enter student name" />
          </Form.Item>

          <Form.Item
            label="Date of Birth"
            name="dateOfBirth"
            rules={[{ required: true, message: "Please select date of birth" }]}
          >
            <Input type="date" />
          </Form.Item>

          <Form.Item
            label="Grade"
            name="grade"
            rules={[{ required: true, message: "Please select grade" }]}
          >
            <Select placeholder="Select grade">
              {grades.map((grade) => (
                <Select.Option key={grade} value={grade}>
                  {grade}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
      <Flex justify="center" style={{ marginTop: 20 }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          style={{ padding: 5 }}
          onClick={showModal}
        >
          Add Student
        </Button>
      </Flex>
      <Flex justify="center" style={{ marginTop: 20 }}>
        <Input
          placeholder="Search..."
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ maxWidth: 400 }}
        />
      </Flex>
      <Table<Student>
        columns={columns}
        dataSource={filteredStudents}
        style={{ margin: 20 }}
        rowKey="id"
      />
    </Flex>
  );
}
