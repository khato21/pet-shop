import styled from "styled-components";

export const Page = styled.div`
  min-height: 100vh;

  padding: 35px 36px 40px;

  background: #ffffff;
  color: #3f3f3f;

  box-sizing: border-box;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 32px;
`;

export const Title = styled.h1`
  margin: 0;

  font-size: 42px;
  font-weight: 700;

  color: #252525;
`;

export const AddButton = styled.button`
  padding: 12px 20px;

  border: none;
  border-radius: 8px;

  background: #4b5563;
  color: #ffffff;

  font-size: 15px;
  font-weight: 600;

  cursor: pointer;

  transition: background 0.2s ease;

  &:hover {
    background: #374151;
  }
`;

export const ManageButton = styled.button`
  padding: 8px 14px;

  border: none;
  border-radius: 7px;

  background: #4b5563;
  color: #ffffff;

  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  transition: background 0.2s ease;

  &:hover {
    background: #374151;
  }
`;

export const Table = styled.table`
  width: 100%;

  table-layout: fixed;

  border-collapse: collapse;

  background: #ffffff;

  border: 1px solid #d9d9d9;
  border-radius: 12px;

  overflow: hidden;

  th,
  td {
    padding: 16px;

    text-align: left;

    border-right: 1px solid #d9d9d9;
    border-bottom: 1px solid #d9d9d9;

    box-sizing: border-box;
  }

  th:last-child,
  td:last-child {
    border-right: none;
  }

  th {
    background: #f5f5f5;

    color: #3f3f3f;

    font-size: 14px;
    font-weight: 600;
  }

  td {
    background: #ffffff;

    color: #4a4a4a;

    font-size: 15px;

    vertical-align: middle;

    word-break: break-word;
    overflow-wrap: anywhere;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  th:nth-child(1),
  td:nth-child(1) {
    width: 15%;
  }

  th:nth-child(2),
  td:nth-child(2) {
    width: 25%;
  }

  th:nth-child(3),
  td:nth-child(3) {
    width: 30%;
  }

  th:nth-child(4),
  td:nth-child(4) {
    width: 30%;
  }
`;

export const Actions = styled.div`
  display: flex;

  gap: 10px;

  align-items: center;
`;

export const DeleteButton = styled.button`
  padding: 8px 14px;

  border: none;
  border-radius: 7px;

  background: #dc2626;
  color: #ffffff;

  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  transition: background 0.2s ease;

  &:hover {
    background: #b91c1c;
  }
`;

export const Message = styled.p`
  margin: 0;

  color: #6b7280;

  font-size: 18px;

  text-align: center;
`;

export const ErrorMessage = styled.p`
  margin: 0;

  color: #ef4444;

  font-size: 18px;

  text-align: center;
`;
