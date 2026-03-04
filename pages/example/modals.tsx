import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Label,
} from "@roketid/windmill-react-ui";
import PageTitle from "example/components/Typography/PageTitle";
import Layout from "example/containers/Layout";

function Modals() {
  // Estados para diferentes tipos de modales
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Estado de carga para simular una acción real (Pro)
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "" });

  // Funciones de control
  const openConfirm = () => setIsConfirmOpen(true);
  const closeConfirm = () => setIsConfirmOpen(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => {
    setIsFormOpen(false);
    setFormData({ name: "" });
  };

  // Simulación de guardado con delay
  const handleAction = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      closeConfirm();
      closeForm();
      alert("¡Acción realizada con éxito en Diolay!");
    }, 2000);
  };

  return (
    <Layout>
      {/* Encabezado Estilo Diolay */}
      <div className="flex flex-col mb-8">
        <PageTitle>Gestión de Componentes</PageTitle>
        <p className="text-sm text-gray-500 dark:text-gray-400 -mt-4 font-medium tracking-wide">
          Sistema de Ventanas Emergentes{" "}
          <span className="text-purple-600 dark:text-purple-400">
            Diolay v2.0
          </span>
        </p>
      </div>

      {/* Grid de Acciones */}
      <div className="grid gap-6 mb-8 md:grid-cols-2">
        <div className="min-w-0 p-6 bg-white rounded-2xl shadow-sm dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
          <h4 className="mb-4 font-semibold text-gray-800 dark:text-gray-300">
            Confirmación de Seguridad
          </h4>
          <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
            Utiliza este modal para acciones críticas que requieran una
            verificación doble por parte del usuario.
          </p>
          <Button
            onClick={openConfirm}
            className="bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
          >
            Eliminar Registro
          </Button>
        </div>

        <div className="min-w-0 p-6 bg-white rounded-2xl shadow-sm dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
          <h4 className="mb-4 font-semibold text-gray-800 dark:text-gray-300">
            Entrada de Datos
          </h4>
          <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
            Un modal optimizado para formularios rápidos, manteniendo el flujo
            de trabajo sin recargar la página.
          </p>
          <Button
            layout="outline"
            onClick={openForm}
            className="border-purple-600 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/10"
          >
            Añadir Nuevo Usuario
          </Button>
        </div>
      </div>

      {/* MODAL 1: CONFIRMACIÓN */}
      <Modal isOpen={isConfirmOpen} onClose={closeConfirm}>
        <ModalHeader className="flex flex-col">
          <span className="text-gray-900 dark:text-gray-100">
            ¿Estás completamente seguro?
          </span>
          <span className="text-xs font-normal text-gray-500 mt-1 uppercase tracking-widest">
            Atención Requerida
          </span>
        </ModalHeader>
        <ModalBody className="text-gray-700 dark:text-gray-400 leading-relaxed">
          Esta acción no se puede deshacer. El registro se eliminará
          permanentemente de los servidores de
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {" "}
            Diolay
          </span>
          .
        </ModalBody>
        <ModalFooter>
          {/* Solución Limpia y Pro: Clases responsivas sin duplicar código */}
          <div className="flex flex-col w-full gap-2 sm:flex-row sm:justify-end">
            <Button
              layout="outline"
              onClick={closeConfirm}
              className="w-full sm:w-auto px-8"
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button
              className={`w-full sm:w-auto px-8 bg-red-600 hover:bg-red-700 ${isLoading ? "opacity-50" : ""}`}
              onClick={handleAction}
            >
              {isLoading ? "Procesando..." : "Sí, eliminar"}
            </Button>
          </div>
        </ModalFooter>
      </Modal>

      {/* MODAL 2: FORMULARIO */}
      <Modal isOpen={isFormOpen} onClose={closeForm}>
        <ModalHeader>Nuevo Usuario</ModalHeader>
        <ModalBody>
          <div className="space-y-4">
            <Label>
              <span className="text-xs font-semibold uppercase tracking-wider opacity-70">
                Nombre Completo
              </span>
              <Input
                className="mt-2 focus:border-purple-400 focus:ring-purple-200 dark:bg-gray-700"
                placeholder="Ej. Juan Diolay"
                value={formData.name}
                onChange={(e) => setFormData({ name: e.target.value })}
              />
            </Label>
            <p className="text-[11px] text-gray-500 italic">
              Al guardar, el usuario recibirá un correo electrónico de
              bienvenida automáticamente.
            </p>
          </div>
        </ModalBody>
        <ModalFooter>
          <div className="flex flex-col w-full gap-2 sm:flex-row sm:justify-end">
            <Button
              layout="outline"
              onClick={closeForm}
              className="w-full sm:w-auto px-8"
            >
              Descartar
            </Button>
            <Button
              onClick={handleAction}
              className="w-full sm:w-auto px-8 bg-purple-600 hover:bg-purple-700"
              disabled={isLoading || !formData.name}
            >
              {isLoading ? "Guardando..." : "Guardar Usuario"}
            </Button>
          </div>
        </ModalFooter>
      </Modal>
    </Layout>
  );
}

export default Modals;
