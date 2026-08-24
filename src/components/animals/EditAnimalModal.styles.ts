import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;

  display: flex;
  justify-content: center;
  align-items: flex-start;

  padding: 70px 24px 40px;

  background: rgba(0, 0, 0, 0.72);

  z-index: 1000;

  overflow: hidden;

  box-sizing: border-box;
`;

export const Modal = styled.div`
  width: 100%;
  max-width: 520px;
  max-height: calc(100vh - 110px);

  padding: 32px;

  background: #ffffff;
  border-radius: 14px;

  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);

  box-sizing: border-box;

  overflow-y: auto;
  overscroll-behavior: contain;

  scrollbar-gutter: stable;
`;

export const Title = styled.h2`
  margin: 0 0 28px;

  color: #1f2937;

  font-size: 26px;
  font-weight: 700;

  text-align: center;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.label`
  color: #374151;

  font-size: 15px;
  font-weight: 600;
`;

export const Input = styled.input`
  width: 100%;
  box-sizing: border-box;

  padding: 13px 14px;

  border: 1px solid #d1d5db;
  border-radius: 8px;

  background: #ffffff;
  color: #111827;

  font-size: 16px;

  &::placeholder {
    color: #9ca3af;
  }

  &:focus {
    outline: none;

    border-color: #4b5563;

    box-shadow: 0 0 0 3px rgba(75, 85, 99, 0.12);
  }
`;

export const Textarea = styled.textarea`
  width: 100%;
  box-sizing: border-box;

  min-height: 120px;

  padding: 13px 14px;

  border: 1px solid #d1d5db;
  border-radius: 8px;

  background: #ffffff;
  color: #111827;

  font-size: 16px;

  resize: vertical;

  &::placeholder {
    color: #9ca3af;
  }

  &:focus {
    outline: none;

    border-color: #4b5563;

    box-shadow: 0 0 0 3px rgba(75, 85, 99, 0.12);
  }
`;

export const CheckboxField = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const Checkbox = styled.input`
  width: 18px;
  height: 18px;

  cursor: pointer;
`;

export const CheckboxLabel = styled.label`
  color: #374151;

  font-size: 15px;
  font-weight: 600;

  cursor: pointer;
`;

export const ErrorMessage = styled.p`
  margin: 0;

  color: #dc2626;

  font-size: 14px;
  font-weight: 500;
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;

  gap: 12px;

  margin-top: 8px;
`;

export const CancelButton = styled.button`
  padding: 11px 20px;

  border: none;
  border-radius: 8px;

  background: #e5e7eb;
  color: #374151;

  font-size: 15px;
  font-weight: 600;

  cursor: pointer;

  transition: background 0.2s ease;

  &:hover {
    background: #d1d5db;
  }
`;

export const SubmitButton = styled.button`
  padding: 11px 20px;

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

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;
