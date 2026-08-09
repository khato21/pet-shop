import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.6);
`;

export const Modal = styled.div`
  width: 100%;
  max-width: 500px;
  padding: 28px;
  background: #ffffff;
  border-radius: 10px;
`;

export const Title = styled.h2`
  margin: 0 0 24px;
  font-size: 24px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
`;

export const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: #666;
  }
`;

export const Textarea = styled.textarea`
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #666;
  }
`;

export const ErrorMessage = styled.p`
  margin: 0;
  font-size: 14px;
  color: #d32f2f;
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
`;

export const CancelButton = styled.button`
  padding: 9px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

export const SubmitButton = styled.button`
  padding: 9px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;
