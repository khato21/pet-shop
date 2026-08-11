import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;

  inset: 0;

  display: flex;

  justify-content: center;

  align-items: center;

  background: rgba(0, 0, 0, 0.55);

  z-index: 1000;
`;

export const Modal = styled.div`
  width: 100%;

  max-width: 500px;

  padding: 32px;

  background: #ffffff;
  color: #1f2937;

  border-radius: 14px;

  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
`;

export const Title = styled.h2`
  margin: 0 0 20px;

  font-size: 28px;
  font-weight: 700;

  color: #111827;

  text-align: center;
`;

export const Message = styled.p`
  margin: 0 0 24px;

  color: #4b5563;

  font-size: 16px;
  line-height: 1.5;

  text-align: center;
`;

export const AnimalName = styled.p`
  margin: 0 0 8px;

  color: #111827;

  font-size: 18px;
  font-weight: 700;

  text-align: center;
`;

export const CategoryName = styled.p`
  margin: 0 0 24px;

  color: #4b5563;

  font-size: 17px;
  font-weight: 600;

  text-align: center;
`;

export const Actions = styled.div`
  display: flex;

  justify-content: flex-end;

  gap: 10px;

  margin-top: 24px;
`;

export const CancelButton = styled.button`
  padding: 10px 18px;

  border: none;
  border-radius: 7px;

  background: #e5e7eb;
  color: #374151;

  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  transition: background 0.2s ease;

  &:hover {
    background: #d1d5db;
  }

  &:disabled {
    opacity: 0.6;

    cursor: not-allowed;
  }
`;

export const DeleteButton = styled.button`
  padding: 10px 18px;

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

  &:disabled {
    opacity: 0.6;

    cursor: not-allowed;
  }
`;

export const ErrorMessage = styled.p`
  margin: 0 0 20px;

  color: #dc2626;

  font-size: 15px;

  text-align: center;
`;
