import fs from "fs";
import { KarabinerRules, KeyCode, To } from "./types";
import { createHyperSubLayers, app, open, rectangle, shell } from "./utils";

const aero = (key: KeyCode, description: string) => ({
  to: [
    { key_code: key, modifiers: ["left_command", "left_control", "left_option", "left_shift"] },
  ] as To[],
  description,
});

const rules: KarabinerRules[] = [
  // Define the Hyper key itself
  {
    description: "Hyper Key (⌃⌥⇧⌘)",
    manipulators: [
      {
        description: "Caps Lock -> Hyper Key (hold for Hyper; tap for Caps Lock)",
        type: "basic",
        from: {
          key_code: "caps_lock",
          modifiers: {
            optional: ["any"],
          },
        },
        // Cast to any because the project's TypeScript types don't include
        // the karabiner parameter key name, but Karabiner accepts it.
        parameters: ({ "basic.to_if_alone_timeout_milliseconds": 500 } as unknown) as any,
        to: [
          {
            set_variable: {
              name: "hyper",
              value: 1,
            },
          },
        ],
        to_after_key_up: [
          {
            set_variable: {
              name: "hyper",
              value: 0,
            },
          },
        ],
        to_if_alone: [
          {
            key_code: "caps_lock",
            // macOS ignores very short caps lock presses
            hold_down_milliseconds: 100,
          } as any,
        ],
      },
    ],
  },
  ...createHyperSubLayers({
    spacebar: open(
      "raycast://extensions/stellate/mxstbr-commands/create-notion-todo"
    ),
    // AeroSpace
    left_arrow: aero("left_arrow", "AeroSpace: focus left"),
    right_arrow: aero("right_arrow", "AeroSpace: focus right"),
    up_arrow: aero("up_arrow", "AeroSpace: focus up"),
    down_arrow: aero("down_arrow", "AeroSpace: focus down"),
    return_or_enter: aero("return_or_enter", "AeroSpace: window mode"),
    tab: aero("tab", "AeroSpace: previous workspace"),
    1: aero("1", "AeroSpace: workspace 1"),
    2: aero("2", "AeroSpace: workspace 2"),
    3: aero("3", "AeroSpace: workspace 3"),
    4: aero("4", "AeroSpace: workspace 4"),
    5: aero("5", "AeroSpace: workspace 5"),
    6: aero("6", "AeroSpace: workspace 6"),
    7: aero("7", "AeroSpace: workspace 7"),
    8: aero("8", "AeroSpace: workspace 8"),
    9: aero("9", "AeroSpace: workspace 9"),
    // b = "B"rowse
    b: {
      // t: open("https://twitter.com"),
      // Quarterly "P"lan
      p: open("https://mxstbr.com/cal"),
      g: open("https://gemini.google.com/app"),
      y: open("https://news.ycombinator.com"),
      f: open("https://facebook.com"),
      r: open("https://reddit.com"),
      h: open("https://hashnode.com/draft"),
    },
    // o = "Open" applications
    o: {
      t: app("iTerm"),
      d: app("Adobe Acrobat Reader"),
      l: app("Microsoft Outlook"),
      v: app("Visual Studio Code"),
      p: app("Microsoft PowerPoint"),
      z: app("Microsoft Teams"),
      m: app("MATLAB_R2026a"),
      f: app("Finder"),
      s: app("Spotify"),
      w: app("Microsoft Word"),
      x: app("Firefox"),
      e: app("Microsoft Edge"),
      c: app("Claude"),
      r: app("Zotero"),
      k: app("Microsoft Excel"),
      n: app("Panoply"),
      i: app("Messages"),
      a: app("Calendar"),
      g: app("Globus Connect Personal"),
      y: app("System Settings"),
      // "W"hatsApp has been replaced by Texts
    },

    // TODO: This doesn't quite work yet.
    // l = "Layouts" via Raycast's custom window management
    // l: {
    //   // Coding layout
    //   c: shell`
    //     open -a "Visual Studio Code.app"
    //     sleep 0.2
    //     open -g "raycast://customWindowManagementCommand?position=topLeft&relativeWidth=0.5"

    //     open -a "Terminal.app"
    //     sleep 0.2
    //     open -g "raycast://customWindowManagementCommand?position=topRight&relativeWidth=0.5"
    //   `,
    // },

    // w = "Window" via AeroSpace (moves, fullscreen, monitor, resize)
    w: {
      semicolon: {
        description: "Window: Hide",
        to: [
          {
            key_code: "h",
            modifiers: ["right_command"],
          },
        ],
      },
      y: aero("f18", "AeroSpace: window to other monitor"),
      o: aero("f18", "AeroSpace: window to other monitor"),
      k: aero("f15", "AeroSpace: move up"),
      j: aero("f14", "AeroSpace: move down"),
      h: aero("f13", "AeroSpace: move left"),
      l: aero("f16", "AeroSpace: move right"),
      f: aero("f17", "AeroSpace: fullscreen"),
      c: aero("f12", "AeroSpace: balance sizes"),
      "equal_sign": aero("f19", "AeroSpace: grow"),
      "hyphen": aero("f20", "AeroSpace: shrink"),
      u: {
        description: "Window: Previous Tab",
        to: [
          {
            key_code: "tab",
            modifiers: ["right_control", "right_shift"],
          },
        ],
      },
      i: {
        description: "Window: Next Tab",
        to: [
          {
            key_code: "tab",
            modifiers: ["right_control"],
          },
        ],
      },
      n: {
        description: "Window: Next Window",
        to: [
          {
            key_code: "grave_accent_and_tilde",
            modifiers: ["right_command"],
          },
        ],
      },
      b: {
        description: "Window: Back",
        to: [
          {
            key_code: "open_bracket",
            modifiers: ["right_command"],
          },
        ],
      },
      // Note: No literal connection. Both f and n are already taken.
      m: {
        description: "Window: Forward",
        to: [
          {
            key_code: "close_bracket",
            modifiers: ["right_command"],
          },
        ],
      },
    },

    // s = "System"
    s: {
      u: {
        to: [
          {
            key_code: "volume_increment",
          },
        ],
      },
      j: {
        to: [
          {
            key_code: "volume_decrement",
          },
        ],
      },
      i: {
        to: [
          {
            key_code: "display_brightness_increment",
          },
        ],
      },
      k: {
        to: [
          {
            key_code: "display_brightness_decrement",
          },
        ],
      },
      l: {
        to: [
          {
            key_code: "q",
            modifiers: ["right_control", "right_command"],
          },
        ],
      },
      p: {
        to: [
          {
            key_code: "play_or_pause",
          },
        ],
      },
      semicolon: {
        to: [
          {
            key_code: "fastforward",
          },
        ],
      },
      e: open(
        `raycast://extensions/thomas/elgato-key-light/toggle?launchType=background`
      ),
      // "D"o not disturb toggle
      d: open(
        `raycast://extensions/yakitrak/do-not-disturb/toggle?launchType=background`
      ),
      // "T"heme
      t: open(`raycast://extensions/raycast/system/toggle-system-appearance`),
      c: open("raycast://extensions/raycast/system/open-camera"),
      // 'v'oice
      v: {
        to: [
          {
            key_code: "spacebar",
            modifiers: ["left_option"],
          },
        ],
      },
    },

    // v = "moVe" which isn't "m" because we want it to be on the left hand
    // so that hjkl work like they do in vim
    v: {
      h: {
        to: [{ key_code: "left_arrow" }],
      },
      j: {
        to: [{ key_code: "down_arrow" }],
      },
      k: {
        to: [{ key_code: "up_arrow" }],
      },
      l: {
        to: [{ key_code: "right_arrow" }],
      },
      // Magicmove via homerow.app
      m: {
        to: [{ key_code: "f", modifiers: ["right_control"] }],
        // TODO: Trigger Vim Easymotion when VSCode is focused
      },
      // Scroll mode via homerow.app
      s: {
        to: [{ key_code: "j", modifiers: ["right_control"] }],
      },
      d: {
        to: [{ key_code: "d", modifiers: ["right_shift", "right_command"] }],
      },
      u: {
        to: [{ key_code: "page_down" }],
      },
      i: {
        to: [{ key_code: "page_up" }],
      },
    },

    // c = Musi*c* which isn't "m" because we want it to be on the left hand
    c: {
      p: {
        to: [{ key_code: "play_or_pause" }],
      },
      n: {
        to: [{ key_code: "fastforward" }],
      },
      b: {
        to: [{ key_code: "rewind" }],
      },
    },

    // r = "Raycast"
    r: {
      c: open("raycast://extensions/thomas/color-picker/pick-color"),
      n: open("raycast://script-commands/dismiss-notifications"),
      l: open(
        "raycast://extensions/stellate/mxstbr-commands/create-mxs-is-shortlink"
      ),
      e: open(
        "raycast://extensions/raycast/emoji-symbols/search-emoji-symbols"
      ),
      p: open("raycast://extensions/raycast/raycast/confetti"),
      a: open("raycast://extensions/raycast/raycast-ai/ai-chat"),
      s: open("raycast://extensions/peduarte/silent-mention/index"),
      h: open(
        "raycast://extensions/raycast/clipboard-history/clipboard-history"
      ),
      1: open(
        "raycast://extensions/VladCuciureanu/toothpick/connect-favorite-device-1"
      ),
      2: open(
        "raycast://extensions/VladCuciureanu/toothpick/connect-favorite-device-2"
      ),
    },
  }),
  {
    description: "Change Backspace to Spacebar when Minecraft is focused",
    manipulators: [
      {
        type: "basic",
        from: {
          key_code: "delete_or_backspace",
        },
        to: [
          {
            key_code: "spacebar",
          },
        ],
        conditions: [
          {
            type: "frontmost_application_if",
            file_paths: [
              "^/Users/mxstbr/Library/Application Support/minecraft/runtime/java-runtime-gamma/mac-os-arm64/java-runtime-gamma/jre.bundle/Contents/Home/bin/java$",
            ],
          },
        ],
      },
    ],
  },
];

fs.writeFileSync(
  "karabiner.json",
  JSON.stringify(
    {
      global: {
        show_in_menu_bar: false,
      },
      profiles: [
        {
          name: "Default",
          complex_modifications: {
            rules,
          },
          // Add the devices configuration here
          devices: [
            {
              identifiers: {
                is_keyboard: true,
                product_id: 5122,
                vendor_id: 12771
              },
              manipulate_caps_lock_led: true,
              simple_modifications: [
                {
                  from: {
                    key_code: "right_option"
                  },
                  to: [
                    {
                      apple_vendor_top_case_key_code: "keyboard_fn"
                    }
                  ]
                }
              ]
            }
          ],
          virtual_hid_keyboard: {
            keyboard_type_v2: "ansi"
          }
        },
      ],
    },
    null,
    2
  )
);

