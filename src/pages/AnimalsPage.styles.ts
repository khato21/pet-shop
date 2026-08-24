import styled from "styled-components";

export const Page = styled.div`
  min-height: 100vh;
  padding: 32px;
  background: #ffffff;
  color: #252525;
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
    padding: 12px 8px;

    text-align: left;

    border-right: 1px solid #d9d9d9;
    border-bottom: 1px solid #d9d9d9;

    overflow: hidden;

    vertical-align: middle;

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

    white-space: normal;
  }

  td {
    background: #ffffff;

    color: #3f3f3f;

    font-size: 14px;
  }

  tbody tr:last-child td {
    border-bottom: none;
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
    width: 11%;
  }

  /* Price USD */
  th:nth-child(4),
  td:nth-child(4) {
    width: 9%;
  }

  /* Price GEL */
  th:nth-child(5),
  td:nth-child(5) {
    width: 9%;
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
    width: 7%;
  }

  /* Category */
  th:nth-child(9),
  td:nth-child(9) {
    width: 10%;
  }

  /* Actions */
  th:nth-child(10),
  td:nth-child(10) {
    width: 15%;
  }

  td:first-child {
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`;

export const DescriptionCell = styled.div`
  display: -webkit-box;

  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;

  overflow: hidden;

  line-height: 1.5;

  word-break: break-word;
  overflow-wrap: anywhere;
`;

export const Actions = styled.div`
  display: flex;
  gap: 6px;

  align-items: center;

  width: 100%;
`;

export const ActionButton = styled.button`
  padding: 7px 10px;

  border: none;
  border-radius: 7px;

  background: #4b5563;
  color: #ffffff;

  font-size: 13px;
  font-weight: 600;

  cursor: pointer;

  white-space: nowrap;

  &:hover {
    background: #374151;
  }
`;

export const DeleteButton = styled.button`
  padding: 7px 10px;

  border: none;
  border-radius: 7px;

  background: #dc2626;
  color: #ffffff;

  font-size: 13px;
  font-weight: 600;

  cursor: pointer;

  white-space: nowrap;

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

export const AnimalImage = styled.img`
  width: 56px;
  height: 56px;

  object-fit: cover;

  border-radius: 8px;

  display: block;
`;
