import { parseTime, type Time } from "@internationalized/date";
import type { KeyboardEvent } from "react";
import {
	DateInput,
	DateSegment,
	Label,
	TimeField,
} from "react-aria-components";
import { useTimerActions, useTimerState } from "../context/TimerContext";

const Timer = () => {
	const { timerValue: value, isRunning, isPaused, canPlay } = useTimerState();
	const { handleTimerChange: onChange } = useTimerActions();
	const parsedValue = fillEmptySegments(parseTime(value));

	const handleChange = (newValue: Time | null) => {
		if (newValue == null) return;
		const normalizedValue = fillEmptySegments(newValue).toString();
		onChange(normalizedValue);
	};

	const handleSegmentKeyDown =
		(segmentType: string) => (e: KeyboardEvent<HTMLSpanElement>) => {
			if (isRunning) return;
			if (e.key !== "Backspace" && e.key !== "Delete") return;
			if (!isTimeSegment(segmentType)) return;
			e.preventDefault();
			e.stopPropagation();
			onChange(parsedValue.set({ [segmentType]: 0 }).toString());
		};

	return (
		<TimeField
			aria-label="input-time"
			granularity="second"
			shouldForceLeadingZeros
			value={parsedValue}
			onChange={handleChange}
			className="border-none bg-transparent outline-none"
			isReadOnly={isRunning}
		>
			<Label />
			<DateInput
				className={`rounded-2xl px-3 py-2 font-[monospace] text-5xl font-semibold tracking-tight transition-all duration-400  ${isRunning ? "text-emerald-100" : isPaused ? "text-yellow-100" : canPlay ? "text-zinc-50" : "text-zinc-200"}`}
				style={{ textShadow: "0 0 28px rgba(255, 255, 255, 0.06)" }}
			>
				{(segment) => (
					<span
						key={segment.type}
						onKeyDownCapture={handleSegmentKeyDown(segment.type)}
					>
						<DateSegment
							segment={segment}
							className={({ isFocused }) =>
								`rounded-md px-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70 ${isFocused ? "bg-purple-500/20 text-blue-100" : ""} `
							}
						/>
					</span>
				)}
			</DateInput>
		</TimeField>
	);
};

function isTimeSegment(type: string): type is "hour" | "minute" | "second" {
	return type === "hour" || type === "minute" || type === "second";
}

function fillEmptySegments(time: Time): Time {
	const hour = time.hour == null ? "00" : String(time.hour).padStart(2, "0");
	const minute =
		time.minute == null ? "00" : String(time.minute).padStart(2, "0");
	const second =
		time.second == null ? "00" : String(time.second).padStart(2, "0");
	return parseTime(`${hour}:${minute}:${second}`);
}

export default Timer;
