import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../store";

import { getAnimals, deleteAnimal } from "../store/thunks/animalThunks";

import { useWebSocket } from "./useWebSocket";

import type { WebSocketMessage } from "../interfaces/websocket.interface";

export const useAnimals = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { animals, loading, error } = useSelector(
    (state: RootState) => state.animals,
  );

  const loadAnimals = useCallback(() => {
    dispatch(getAnimals());
  }, [dispatch]);

  const deleteAnimalById = useCallback(
    async (id: string) => {
      await dispatch(deleteAnimal(id)).unwrap();
    },
    [dispatch],
  );

  const handleWebSocketMessage = useCallback(
    async (message: WebSocketMessage) => {
      if (message.type !== "RESOURCE_CHANGED") {
        return;
      }

      if (message.source !== "SHOP" || message.resource !== "animals") {
        return;
      }

      console.log(
        "ADMIN received SHOP WebSocket message:",
        message.action,
        message.id,
      );

      await dispatch(getAnimals()).unwrap();

      console.log("ADMIN animals refreshed from SHOP change");
    },
    [dispatch],
  );

  const { sendMessage } = useWebSocket(handleWebSocketMessage);

  useEffect(() => {
    loadAnimals();
  }, [loadAnimals]);

  return {
    animals,
    loading,
    error,
    loadAnimals,
    deleteAnimalById,
    sendMessage,
  };
};
