import styled from "styled-components";

export const Page = styled.div`
  min-height: 100vh;
  padding: 40px;
  background: #16171e;
  color: #ffffff;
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

export const Table = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  background: #1f2028;
  border-radius: 12px;
  overflow: hidden;

  th,
  td {
    padding: 14px 10px;
    text-align: left;
    border-bottom: 1px solid #353640;
    overflow: hidden;
  }

  th {
    background: #252631;
    color: #d1d5db;
    font-size: 14px;
    font-weight: 600;
  }

  td {
    color: #e5e7eb;
    font-size: 15px;
  }

  /* ID */
  th:nth-child(1),
  td:nth-child(1) {
    width: 6%;
  }

  /* Image */
  th:nth-child(2),
  td:nth-child(2) {
    width: 8%;
  }

  /* Name */
  th:nth-child(3),
  td:nth-child(3) {
    width: 12%;
  }

  /* Price USD */
  th:nth-child(4),
  td:nth-child(4) {
    width: 10%;
  }

  /* Price GEL */
  th:nth-child(5),
  td:nth-child(5) {
    width: 10%;
  }

  /* Description */
  th:nth-child(6),
  td:nth-child(6) {
    width: 18%;
  }

  /* Popular */
  th:nth-child(7),
  td:nth-child(7) {
    width: 8%;
  }

  /* Stock */
  th:nth-child(8),
  td:nth-child(8) {
    width: 8%;
  }

  /* Actions */
  th:nth-child(9),
  td:nth-child(9) {
    width: 20%;
  }

  td:first-child {
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const ActionButton = styled.button`
  padding: 8px 12px;
  border: none;
  border-radius: 7px;
  background: #4b5563;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #374151;
  }
`;

export const DeleteButton = styled.button`
  padding: 8px 12px;
  border: none;
  border-radius: 7px;
  background: #dc2626;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #b91c1c;
  }
`;

export const Message = styled.p`
  margin: 0;
  color: #9ca3af;
  font-size: 18px;
  text-align: center;
`;

export const ErrorMessage = styled.p`
  margin: 0;
  color: #ef4444;
  font-size: 18px;
  text-align: center;
`;

export const AnimalImage = styled.img`
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 8px;
`;
