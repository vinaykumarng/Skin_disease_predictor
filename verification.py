import os

base_dir = "D:\Z drive\Minor Project\SkinDiseasePredictor\Dataset\skin_dataset_split"

for split in ["train", "val", "test"]:
    print(f"\n📁 {split.upper()} SET")
    split_path = os.path.join(base_dir, split)

    total = 0
    for class_name in os.listdir(split_path):
        class_path = os.path.join(split_path, class_name)
        count = len(os.listdir(class_path))
        total += count
        print(f"{class_name} : {count}")

    print(f"Total images in {split}: {total}")