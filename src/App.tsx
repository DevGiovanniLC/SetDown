import "./App.css";
import ActionGroup from "./components/ActionGroup";
import Timer from "./components/Timer";
import TimerController from "./components/TimerController";
import TimerSelector from "./components/TimerSelector";
import Titlebar from "./components/Titlebar";

function App() {
	return (
		<div className="relative flex h-full w-full flex-col items-center justify-center">
			<Titlebar />
			<div
				className="pointer-events-none absolute -left-24 top-16 h-120 w-120 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.82)_0%,rgba(59,130,246,0.55)_40%,rgba(30,64,175,0.25)_72%,transparent_100%)] opacity-60 blur-[120px] animate-drift"
			/>
			<div
				className="pointer-events-none absolute -right-24 -bottom-40 h-120 w-120 rounded-full bg-[radial-gradient(circle_at_70%_35%,rgba(232,121,249,0.84)_0%,rgba(168,85,247,0.56)_44%,rgba(91,33,182,0.28)_74%,transparent_100%)] opacity-60 blur-[120px] animate-drift [animation-delay:-6s]"
			/>
			<div
				className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-6 bg-zinc-900/30 bg-[linear-gradient(125deg,rgba(24,29,48,0.38)_0%,rgba(20,23,36,0.247)_58%,rgba(17,19,30,0.5)_100%),radial-gradient(circle_at_85%_8%,rgba(59,130,246,0.18)_0%,transparent_38%),radial-gradient(circle_at_10%_90%,rgba(168,85,247,0.18)_0%,transparent_40%)] px-8 py-5 backdrop-blur-[64px] backdrop-saturate-[180%] shadow-[0_22px_60px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_0_rgba(255,255,255,0.12)] animate-card-in"
			>
				<div className="grid grid-cols-[74px_minmax(0,1fr)_74px] items-start gap-x-3">
					<aside
						className="flex h-full items-center"
						aria-label="Acciones al finalizar"
					>
						<ActionGroup />
					</aside>

					<main className="flex flex-col items-center justify-center gap-6 px-6 py-8">
						<div className="ml-8 flex items-center justify-center">
							<Timer />
							<TimerSelector />
						</div>
						<TimerController />
					</main>
					<div className="w-18.5" aria-hidden="true" />
				</div>
			</div>
		</div>
	);
}

export default App;
