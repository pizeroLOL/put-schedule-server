import z from "zod";

export const csesV1 = z.object({
  version: z.literal(1),
  subjects: z
    .object({
      name: z.string(),
      room: z.string().optional(),
      teacher: z.string().optional(),
      simplified_name: z.string().optional(),
    })
    .array(),
  schedules: z
    .object({
      name: z.string(),
      enable_day: z.literal([1, 2, 3, 4, 5, 6, 7]),
      weeks: z.literal(["all", "odd", "even"]),
      classes: z
        .object({
          subject: z.string(),
          start_time: z.iso.time({ precision: 0 }),
          end_time: z.iso.time({ precision: 0 }),
        })
        .array(),
    })
    .array(),
});

export const csesV2 = z.object({
  version: z.literal(2),
  configuration: z.object({
    name: z.string(),
    description: z.string().optional(),
    cycle: z.object({
      work_count: z.int().gte(2),
      rest_count: z.int().gte(2),
      spans: z
        .object({
          activity: z.enum(["work", "rest"]),
          count: z.int().gte(1),
        })
        .array(),
    }),
  }),
  subjects: z
    .object({
      name: z.string(),
      teacher: z.string().optional(),
      location: z.string().optional(),
      simplified_name: z.string().optional(),
    })
    .array(),
  schedules: z
    .object({
      name: z.string(),
      enable_day: z.int().gte(1).array(),
      classes: z
        .object({
          subject: z.string(),
          start_time: z.iso.time({ precision: 0 }),
          end_time: z.iso.time({ precision: 0 }),
        })
        .array(),
    })
    .array(),
});

export const cses = z.discriminatedUnion("version", [csesV1, csesV2]);

// 周日到周六
const cw1WeekDays = z.enum(["0", "1", "2", "3", "4", "5", "6"]);
const cw1WeekDaysWithDefault = z.enum([
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "default",
]);

const cw1TimelineUnitType = z.literal([0, 1]);

export const cw1 = z.object({
  part: z.record(
    z.string(),
    z.tuple([
      z.int().gte(0).lte(23),
      z.int().gte(0).lte(59),
      z.enum(["part", "break"]),
    ]),
  ),
  part_name: z.record(z.string(), z.string()),
  timeline: z.record(
    cw1WeekDaysWithDefault,
    z.tuple([cw1TimelineUnitType, z.string(), z.int(), z.int()]).array(),
  ),
  timeline_even: z.record(
    cw1WeekDaysWithDefault,
    z.tuple([cw1TimelineUnitType, z.string(), z.int(), z.int()]).array(),
  ),
  schedule: z.record(cw1WeekDays, z.string().array()),
  schedule_even: z.record(cw1WeekDays, z.string().array()),
});

export const ci2 = z.object({
  Name: z.string(),
  TimeLayouts: z.record(
    z.guid(),
    z.object({
      Name: z.string(),
      Layouts: z
        .object({
          StartTime: z.iso.time({ precision: 0 }),
          EndTime: z.iso.time({ precision: 0 }),
          TimeType: z.literal([0, 1, 2, 3]),
          IsHideDefault: z.boolean(),
          DefaultClassId: z.guid(),
          BreakName: z.string(),
          // ActionSet: z.object({})
        })
        .array(),
    }),
  ),
  ClassPlans: z.record(
    z.guid(),
    z.object({
      TimeLayoutId: z.guid(),
      TimeRule: z.object({
        WeekDay: z.int().gte(0).lte(6),
        WeekCountDiv: z.int().gte(0),
        WeekCountDivTotal: z.int().gte(0),
      }),
      Classes: z
        .object({
          SubjectId: z.guid(),
          IsChangedClass: z.boolean(),
          IsEnabled: z.boolean(),
        })
        .array(),
      Name: z.string(),
      IsOverlay: z.boolean(),
      OverlaySourceId: z.guid(),
      OverlaySetupTime: z.iso.datetime({ offset: true }),
      IsEnabled: z.boolean(),
      AssociatedGroup: z.guid(),
    }),
  ),
  Subjects: z.record(
    z.guid(),
    z.object({
      Name: z.string(),
      Initial: z.string(),
      TeacherName: z.string(),
      IsOutDoor: z.boolean(),
    }),
  ),
  IsOverlayClassPlanEnabled: z.boolean(),
  OverlayClassPlanId: z.guid().nullable(),
  TempClassPlanId: z.guid().nullable(),
  TempClassPlanSetupTime: z.iso.datetime({ offset: true }),
  ClassPlanGroups: z.record(
    z.guid(),
    z.object({
      Name: z.string(),
      IsGlobal: z.boolean(),
    }),
  ),
  SelectedClassPlanGroupId: z.guid(),
  TempClassPlanGroupId: z.guid().nullable(),
  TempClassPlanGroupExpireTime: z.iso.datetime({ offset: true }),
  IsTempClassPlanGroupEnabled: z.boolean(),
  TempClassPlanGroupType: z.literal([0, 1]),
  Id: z.guid(),
  OrderedSchedules: z.record(
    z.iso.datetime({ offset: true }),
    z.object({
      ClassPlanId: z.guid(),
    }),
  ),
});

export const configV1 = z.object({
  version: z.literal(1),
  server: z.object({
    putIsland: z
      .record(
        z.string(),
        z.object({
          url: z.url(),
          configPath: z.file(),
          configType: z.enum(["CSES", "CW1"]),
          useEven: z.boolean(),
        }),
      )
      .optional(),
  }),
});
