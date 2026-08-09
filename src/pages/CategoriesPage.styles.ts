import styled from "styled-components";

export const Page = styled.div`
  padding: 32px;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 28px;
`;

export const AddButton = styled.button`
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  th,
  td {
    padding: 14px;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }

  th {
    font-weight: 600;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
`;

export const ActionButton = styled.button`
  padding: 7px 12px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;

export const DeleteButton = styled.button`
  padding: 7px 12px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;

export const Message = styled.p`
  padding: 32px;
`;

export const ErrorMessage = styled.p`
  padding: 32px;
`;
