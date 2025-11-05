/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetAllClientsQuery } from "@/redux/features/utils/utilsApi";
import { PlusOutlined } from "@ant-design/icons";
import { Button, Col, Divider, Form, Select } from "antd";
import { useState } from "react";

export default function SelectClient({
  onSelect,
}: {
  onSelect?: (client: any) => void;
}) {
  const [clientSearch] = useState("");

  // Fetch data using Redux hooks
  const { data: clients, isLoading: clientsLoading } = useGetAllClientsQuery({
    search: clientSearch,
  });

  return (
    <>
      <Col xs={24} sm={12} lg={4}>
        <Form.Item
          label="Select Client"
          name="clientId"
          rules={[
            {
              required: true,
              message: "Please select a client",
            },
          ]}
        >
          <Select
            showSearch
            allowClear
            placeholder="Select a Client"
            loading={clientsLoading}
            options={clients?.data?.map((client) => ({
              value: client.id,
              label: client.name,
            }))}
            onSelect={(value) => {
              const selectedClient = clients?.data?.find(
                (item) => item.id === value,
              );

              if (onSelect) {
                onSelect(selectedClient);
              }
            }}
            filterOption={false}
            popupRender={(menu) => (
              <>
                <Button
                  icon={<PlusOutlined />}
                  block
                  // onClick={() =>setShowClientCreateModal(true)}
                >
                  Add Client
                </Button>
                <Divider style={{ margin: "8px 0" }} />
                {menu}
              </>
            )}
          />
        </Form.Item>
      </Col>
    </>
  );
}
