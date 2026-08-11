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
  margin: 0 0 8px;

  font-size: 28px;
  font-weight: 700;

  color: #111827;
`;

export const AnimalName = styled.p`
  margin: 0 0 24px;

  font-size: 18px;
  font-weight: 600;

  color: #4b5563;
`;

export const CategoryList = styled.div`
  display: flex;
  flex-direction: column;

  gap: 12px;

  margin-bottom: 24px;
`;

export const CategoryItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 14px 16px;

  background: #f3f4f6;

  border: 1px solid #e5e7eb;
  border-radius: 8px;
`;

export const CategoryInfo = styled.div`
  display: flex;
  align-items: center;

  gap: 12px;
`;

export const CategoryId = styled.span`
  font-size: 15px;
  font-weight: 700;

  color: #374151;
`;

export const CategoryTitle = styled.span`
  font-size: 16px;
  font-weight: 600;

  color: #111827;
`;

export const RemoveButton = styled.button`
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
  margin: 0 0 24px;

  color: #6b7280;

  font-size: 16px;

  text-align: center;
`;

export const ErrorMessage = styled.p`
  margin: 0 0 24px;

  color: #dc2626;

  font-size: 16px;

  text-align: center;
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;

  gap: 10px;

  margin-top: 24px;
`;

export const CloseButton = styled.button`
  padding: 10px 18px;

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
