import { handlers } from "@/api";
import AppLayout from "@/layout/AppLayout";
import {
  Alert,
  Badge,
  Button,
  Code,
  Container,
  Group,
  Paper,
  Stack,
  Text,
  Textarea,
  Title,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import {
  CheckCircleIcon,
  ClockIcon,
  LightningIcon,
  SparkleIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { printTerm, type InterpretationOutput } from "common";
import { useEffect, useState } from "react";
import classes from "./SimpleInterpreter.module.css";

const PRESETS = [
  { label: "Identity", code: "x => x" },
  { label: "Apply Identity", code: "(x => x) (y => y)" },
  { label: "Const Function", code: "x y => x" },
  { label: "Church Numeral (1)", code: "f x => f x" },
  { label: "Syntax Error Example", code: "(x => x" },
];

/**
 * The "SimpleInterpreter" page.
 * @returns the rendered "SimpleInterpreter" page component.
 */
export default function SimpleInterpreter() {
  const [inputText, setInputText] = useState("(x => x) (y => y)");
  const [debouncedInput] = useDebouncedValue(inputText, 500);

  const isDebouncing = inputText !== debouncedInput;

  const [result, setResult] = useState<InterpretationOutput | null>(null);

  useEffect(
    () =>
      void (async () => {
        if (!debouncedInput.trim()) {
          setResult(null);
          return;
        }
        try {
          setResult(await handlers["interpret"](debouncedInput));
        } catch (err) {
          console.error(err);
          setResult(null);
        }
      })(),
    [debouncedInput]
  );

  const parseError = result?.type === "parsing-error" ? result.error : null;
  const evalError = result?.type === "evaluation-error" ? result.error : null;
  const cached = result?.type === "evaluated" ? result.cached : null;
  const printedValue =
    result?.type === "evaluated" ? printTerm(result.value) : null;

  const inputLines = inputText.split("\n");

  return (
    <AppLayout title={"SimpleInterpreter"}>
      <Container size="lg" py="lg">
        <Stack gap="lg">
          <div>
            <Title order={2}>{"Lambda Calculus Interpreter"}</Title>
            <Text size="sm" mt="xs">
              {
                "Write a lambda calculus term below. The parser automatically evaluates your program 0.5s after you stop typing."
              }
            </Text>
          </div>

          <Group gap="xs">
            <Text size="xs" fw={600}>
              {"Presets:"}
            </Text>
            {PRESETS.map((preset) => (
              <Button
                key={preset.label}
                variant="default"
                size="xs"
                onClick={() => setInputText(preset.code)}
              >
                {preset.label}
              </Button>
            ))}
          </Group>

          <Stack gap="xs">
            <Group justify="space-between" align="center">
              <Text size="sm" fw={600}>
                {"Input Text"}
              </Text>
              {isDebouncing ? (
                <Badge
                  color="dark"
                  variant="filled"
                  leftSection={<ClockIcon size={12} />}
                >
                  {"Waiting for pause (0.5s)..."}
                </Badge>
              ) : parseError ? (
                <Badge
                  color="dark"
                  variant="filled"
                  leftSection={<WarningCircleIcon size={12} />}
                >
                  {"Parse Error"}
                </Badge>
              ) : debouncedInput.trim() ? (
                <Badge
                  color="dark"
                  variant="filled"
                  leftSection={<CheckCircleIcon size={12} />}
                >
                  {"Parsed & Evaluated"}
                </Badge>
              ) : null}
            </Group>

            <Textarea
              value={inputText}
              onChange={(e) => setInputText(e.currentTarget.value)}
              placeholder="e.g. (x => x) (y => y)"
              autosize
              minRows={3}
              maxRows={10}
              styles={{
                input: {
                  fontFamily: "var(--mantine-font-family-monospace)",
                },
              }}
              error={parseError ? true : undefined}
            />
          </Stack>

          {parseError && (
            <Stack gap="xs">
              <Group gap="xs">
                <WarningCircleIcon
                  size={16}
                  color="var(--mantine-color-error)"
                />
                <Text size="xs" fw={700} c="red">
                  {"Inline Parse Error Annotation:"}
                </Text>
              </Group>

              <div className={classes["codeContainer"]}>
                {inputLines.map((line, idx) => {
                  const isErrorLine =
                    parseError &&
                    (parseError.position.line === idx ||
                      (parseError.position.line >= inputLines.length &&
                        idx === inputLines.length - 1));

                  const lineKey = `line-${idx}-${line}`;

                  return (
                    <div key={lineKey}>
                      <div
                        className={`${classes["codeLineRow"]} ${
                          isErrorLine ? classes["lineHighlightError"] : ""
                        }`}
                      >
                        <span className={classes["lineNumber"]}>{idx + 1}</span>
                        <span className={classes["lineContent"]}>
                          {line || " "}
                        </span>
                      </div>

                      {isErrorLine && parseError && (
                        <div className={classes["inlineErrorRow"]}>
                          <div className={classes["inlineErrorGutter"]} />
                          <div className={classes["inlineErrorContent"]}>
                            {" ".repeat(
                              Math.max(0, parseError.position.column)
                            )}
                            {"^--- Parsing error: "}
                            {parseError.message}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Stack>
          )}

          <Stack gap="xs">
            <Text size="sm" fw={600}>
              {"Evaluated Output"}
            </Text>

            {parseError ? (
              <Alert
                color="red"
                variant="filled"
                icon={<WarningCircleIcon size={18} />}
                title="Cannot evaluate program"
              >
                {
                  "Please fix the parse error above before evaluation can proceed."
                }
              </Alert>
            ) : evalError ? (
              <Alert
                color="orange"
                variant="filled"
                icon={<LightningIcon size={18} />}
                title="Evaluation Error"
              >
                {evalError}
              </Alert>
            ) : printedValue !== null ? (
              <Paper className={classes["resultContainer"]} p="md">
                <Group justify="space-between" mb="xs">
                  <Group gap="xs">
                    <SparkleIcon
                      size={16}
                      color="var(--mantine-color-anchor)"
                    />
                    <Text size="xs" fw={700} tt="uppercase">
                      {"Result"}
                    </Text>
                  </Group>
                  <Group gap="xs">
                    {cached && (
                      <Badge color="dark" size="xs" variant="filled">
                        {"Cached"}
                      </Badge>
                    )}
                    <Badge color="dark" size="xs" variant="filled">
                      {"Normal Form"}
                    </Badge>
                  </Group>
                </Group>
                <Code block fz="lg">
                  {printedValue}
                </Code>
              </Paper>
            ) : (
              <Paper className={classes["resultContainer"]} p="md">
                <Text size="sm">
                  {
                    "Enter a valid lambda term above to see the evaluated result."
                  }
                </Text>
              </Paper>
            )}
          </Stack>
        </Stack>
      </Container>
    </AppLayout>
  );
}
