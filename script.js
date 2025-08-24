// 1. Hüquqi terminlərin olduğu kiçik məlumat bazamızı yaradırıq.
const terminler = {
    "iddiaçı": "Məhkəmədə iddia qaldıran fiziki və ya hüquqi şəxs.",
    "cavabdeh": "Məhkəmədə iddianın ünvanlandığı, yəni kimə qarşı iddia qaldırıldığı şəxs.",
    "kassasiya": "Məhkəmə qərarlarından verilən şikayətə yuxarı instansiya məhkəməsində baxılması proseduru.",
    "prezident": "Azerbaycan Respublikasinin dovlet bascisidir.",
    "hüquq": "Cəmiyyətdə insanların davranışını tənzimləyən və dövlət tərəfindən müəyyən edilən normalar sistemi."
};

// 2. HTML elementlərimizi JavaScript-də "tuturuq".
const axtarishInput = document.getElementById('axtarishInput');
const axtarButton = document.getElementById('axtarButton');
const neticeDiv = document.getElementById('neticeDiv');

// 3. Düyməyə basılanda işə düşəcək funksiyanı yazırıq.