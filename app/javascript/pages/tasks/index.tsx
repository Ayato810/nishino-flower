import { Box, Button, FloatingIndicator, Stack, TagsInput, UnstyledButton, Group } from "@mantine/core";
import { useState } from "react";
import classes from './styles.module.css'
import { IconDice, IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import { useForm, usePage, router } from "@inertiajs/react";
import Task from "@/models/Task";

export default function TaskPage() {
    const { tasks: initialTasks } = usePage<{ tasks: Task[] }>().props;
    const [rootRef, setRootRef] = useState<HTMLDivElement | null>(null);
    const [controlsRefs, setControlsRefs] = useState<Record<string, HTMLButtonElement | null>>({});
    const [active, setActive] = useState(0);
    const [value, setValue] = useState<string[]>(initialTasks.map((task: Task) => task.name));
    const [selected, setSelected] = useState<boolean>(false);
    const [weights, setWeights] = useState<Record<number, number>>(
        Object.fromEntries(initialTasks.map((task: Task) => [task.id, task.weight ?? 1]))
    );

    const setControlRef = (index: number) => (node: HTMLButtonElement) => {
        controlsRefs[index] = node;
        setControlsRefs(controlsRefs);
    };

    const { post, delete: destroy, transform } = useForm({ tag: "" });

    const controls = value.map((item: string, index: number) => (
        <UnstyledButton
            key={item}
            className={classes.control}
            ref={setControlRef(index)}
            onClick={() => setActive(index)}
            mod={{ active: active === index }}
        >
            <span className={classes.controlLabel}>{item}</span>
        </UnstyledButton>
    ));

    function getRandom(): void {
        const visibleTasks = initialTasks.filter((task: Task) =>
            value.includes(task.name)
        );

        // Build weighted list
        const weightedPool: number[] = [];

        visibleTasks.forEach((task) => {
            const weight = weights[task.id] ?? 1;

            for (let i = 0; i < weight; i++) {
                const index = value.findIndex((v) => v === task.name);
                if (index !== -1) weightedPool.push(index);
            }
        });

        console.log("Weighted Pool:", weightedPool);

        if (weightedPool.length === 0) return;

        const randomIndex =
            weightedPool[Math.floor(Math.random() * weightedPool.length)];

        setActive(randomIndex);
        setSelected(true);
        setTimeout(() => setSelected(false), 1000);
    }

    function createTag(tags: string[]) {
        if (tags.length < value.length) return;
        transform((data) => ({ ...data, tag: tags[tags.length - 1] }));
        post("/tasks");
        setValue(tags);
    }

    function deleteTag(tag: string) {
        setValue(value.filter((item) => item !== tag));
        const id = initialTasks.find((task: Task) => task.name === tag)?.id;
        destroy(`/tasks/${id}`);
    }

    function updateWeight(taskId: number, delta: number) {
        const current = weights[taskId] ?? 1;
        const next = Math.max(0, current + delta);
        setWeights((prev) => ({ ...prev, [taskId]: next }));
        router.patch(`/tasks/${taskId}`, { weight: next });
    }

    const weightControls = initialTasks
        .filter((task: Task) => value.includes(task.name))
        .map((task: Task) => (
            <Button.Group key={task.id}>
                <Button
                    variant="default"
                    radius="md"
                    onClick={() => updateWeight(task.id, -1)}
                >
                    <IconChevronDown color="var(--mantine-color-red-text)" />
                </Button>
                <Button.GroupSection
                    variant="default"
                    bg="var(--mantine-color-body)"
                    miw={120}
                    style={{ textAlign: "center" }}
                >
                    {task.name} · {weights[task.id] ?? 1}
                </Button.GroupSection>
                <Button
                    variant="default"
                    radius="md"
                    onClick={() => updateWeight(task.id, 1)}
                >
                    <IconChevronUp color="var(--mantine-color-teal-text)" />
                </Button>
            </Button.Group>
        ));

    return (
        <Stack h="100%" mx="auto" w={800} align="center">
            <TagsInput
                w="100%"
                data={[]}
                value={value}
                onChange={(tags: string[]) => createTag(tags)}
                onRemove={(tag: string) => deleteTag(tag)}
                label="Add task"
                placeholder="Enter task name"
            />
            <Group gap="sm" wrap="wrap" justify="center">
                {weightControls}
            </Group>
            <Box className={classes.root} ref={setRootRef}>
                {controls}
                <FloatingIndicator
                    target={controlsRefs[active]}
                    parent={rootRef}
                    className={selected ? classes.selected : classes.indicator}
                />
            </Box>
            <Button onClick={() => getRandom()} rightSection={<IconDice size={14} />}>
                Get Random
            </Button>
        </Stack>
    );
}