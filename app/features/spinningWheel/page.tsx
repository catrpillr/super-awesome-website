"use client";
import "@/styles/spinningWheel.css";
import React from "react";

class SpinningWheelPage extends React.Component<
  unknown,
  {
    spinning: boolean;
    rotation: number;
    winningIndex: number | null;
    winningSegment: string | null;
  }
> {
  SEGMENTS = [
    { label: "1", color: "#f87171" },
    { label: "2", color: "#fbbf24" },
    { label: "3", color: "#34d399" },
    { label: "4", color: "#60a5fa" },
    { label: "5", color: "#a78bfa" },
    { label: "6", color: "#f472b6" },
  ];

  anglePerSegment = 360 / this.SEGMENTS.length;

  constructor(props: never) {
    super(props);
    this.state = {
      spinning: false,
      rotation: 0,
      winningIndex: null,
      winningSegment: null,
    };
  }

  /**
   * Generate the clip-path for a given segment index to create a pie slice shape.
   * @param index segment index
   * @returns polygon clip-path string for the segment
   */
  generateSlicePath(index: number): string {
    const startAngle = index * this.anglePerSegment;
    const endAngle = startAngle + this.anglePerSegment;
    const startRad = (startAngle - 90) * (Math.PI / 180);
    const endRad = (endAngle - 90) * (Math.PI / 180);
    const x1 = 50 + 50 * Math.cos(startRad);
    const y1 = 50 + 50 * Math.sin(startRad);
    const x2 = 50 + 50 * Math.cos(endRad);
    const y2 = 50 + 50 * Math.sin(endRad);
    return `polygon(50% 50%, ${x1}% ${y1}%, ${x2}% ${y2}%)`;
  }

  /**
   * Get the base angle depending on the number of segments.
   * @returns base angle in degrees
   */
  getBaseAngle(): number {
    return 360 / this.SEGMENTS.length;
  }
  /**
   * Return the angle for a given segment index.
   * @param index segment index
   * @returns angle in degrees for the segment
   */
  getAngleForSegment(index: number): number {
    return index * this.getBaseAngle();
  }
  /**
   * Spin the wheel and determine the winning segment.
   */
  spinWheel() {
    //  reset
    this.setState({
      winningIndex: null,
      winningSegment: null,
    });

    //  calculate winning segment
    const randomIndex = Math.floor(Math.random() * this.SEGMENTS.length);
    const winningSegment = this.SEGMENTS[randomIndex].label;

    //  calculate rotations
    const extraSpins = Math.floor(Math.random() * 3 + 3);
    const offset = this.getBaseAngle() / 2; // offset to land in the middle of the segment
    const destinationAngle =
      360 - (this.getAngleForSegment(randomIndex) + offset);
    const rotation = 360 * extraSpins + destinationAngle;

    // set state
    this.setState({
      rotation,
      winningIndex: randomIndex,
      winningSegment,
      spinning: true,
    });
  }

  spinningEnd = () => {
    this.setState({ spinning: false, rotation: this.state.rotation % 360 });
    console.log("this.state.rotation % 360: ", this.state.rotation % 360);
  };

  render() {
    return (
      <div className="flex min-h-screen items-center justify-center flex-col gap-4">
        <h1 className="text-3xl font-bold text-amber-400">
          Spinning Wheel Page
        </h1>

        <div className="spin-container w-64 h-64">
          <div
            className="absolute w-64 h-64 flex justify-center items-center overflow-hidden rounded-full border-4 border-amber-400"
            style={{
              transform: `rotate(${this.state.rotation}deg)`,
              transition: this.state.spinning
                ? "transform 4s cubic-bezier(0.33, 1, 0.68, 1)"
                : "none",
            }}
            onTransitionEnd={this.spinningEnd}
          >
            {this.SEGMENTS.map((segment, index) => (
              <span
                key={index}
                className="absolute"
                style={{
                  width: "120%",
                  height: "120%",
                  backgroundColor: segment.color,
                  clipPath: this.generateSlicePath(index),
                }}
              >
                <span
                  className="text-white text-2xl font-bold absolute left-1/2 top-1/2 "
                  style={{
                    // transform: `translate(-50%, -50%) rotate(${this.getAngleForSegment(index)}deg)`,
                    // left: "50%",
                    // top: "50%",
                    transform: `translate(-50%, -50%) rotate(${
                      this.getAngleForSegment(index) + this.anglePerSegment / 2
                    }deg) translate(0, -100px)`,
                  }}
                >
                  {/* rotate(${this.getAngleForSegment(index)}deg)  */}
                  {segment.label}
                </span>
              </span>
            ))}
          </div>
          {/* Pointer */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <div
              className="w-0 h-0 mx-auto"
              style={{
                borderLeft: "12px solid transparent",
                borderRight: "12px solid transparent",
                borderTop: "20px solid white",
              }}
            ></div>
          </div>
        </div>

        <button
          className="p-2 rounded-2xl bg-amber-400"
          onClick={() => this.spinWheel()}
        >
          Ça tourne !
        </button>

        {!this.state.spinning && (
          <p
            className="text-2xl font-bold"
            style={{ color: this.SEGMENTS[this.state.winningIndex || 0].color }}
          >
            {this.state.winningSegment}
          </p>
        )}
      </div>
    );
  }
}

export default SpinningWheelPage;
