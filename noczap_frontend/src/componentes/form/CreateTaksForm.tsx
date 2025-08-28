import { Dialog, Flex} from "@radix-ui/themes";
import { ButtonNew } from "../button/ButtonNew";
import { ButtonSubmit } from "../button/ButtonSubmit";
import { ButtonCancel } from "../button/ButtonCancel";
import { InputBox } from "../input/InputBox";
import { SelectBox } from "../input/SelectBox";

export const CreateTaskForm: React.FC = () => {
  const statusOptions = [
    { value: "waiting", label: "Aguardando" },
    { value: "in progress", label: "Em progresso" },
    { value: "completed", label: "Concluído" },
  ];
  const priorityOptions = [
    { value: "low", label: "Baixa" },
    { value: "medium", label: "Média" },
    { value: "high", label: "Alta" },
  ];
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <ButtonNew />
      </Dialog.Trigger>

      <Dialog.Content maxWidth="32rem">
        <Dialog.Title> Nova Tarefa</Dialog.Title>
        <Dialog.Description>Adicione novas tarefas.</Dialog.Description>
        <form>
          <Flex direction="column" gap="4">
            <InputBox
              htmlFor="title"
              label="Título"
              placeholder="Defina um título"
              name="title"
              id="title"
              type="text"
              autoFocus
              required
            />
            <InputBox
              htmlFor="description"
              label="Descrição"
              placeholder="Defina uma descrição"
              name="description"
              id="description"
              type="text"
              required
            />
            <SelectBox
              htmlFor="status"
              label="Status"
              name="status"
              id="status"
              placeholder="Defina um status"
              options={statusOptions}
              required
            />
            <SelectBox
              htmlFor="priority"
              label="Prioridade"
              name="priority"
              id="priority"
              placeholder="Defina um Prioridade"
              options={priorityOptions}
              required
            />
            <InputBox
              htmlFor="term"
              label="Data de finalização"
              name="term"
              id="term"
              type="date"
              required
            />
            <Flex gap="2" justify="end">
              <Dialog.Close>
                <ButtonCancel />
              </Dialog.Close>
              <ButtonSubmit />
            </Flex>
          </Flex>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
};
