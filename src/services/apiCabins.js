import supabase, { supabaseUrl } from "./supabase";

export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded");
  }

  return data;
}

export async function deleteCabin(id) {
  const { error } = await supabase.from("cabins").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be deleted");
  }
}

export async function createEditCabin(newCabinObj, id) {
  const hasImagePath = newCabinObj.image?.startsWith?.(supabaseUrl);

  const imageName = `${Math.random()}-${newCabinObj.image.name}`.replaceAll(
    "/",
    ""
  );

  const imagePath = hasImagePath
    ? newCabinObj.image
    : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;

  let data, error;

  // A) Create
  if (!id) {
    ({ data, error } = await supabase
      .from("cabins")
      .insert([{ ...newCabinObj, image: imagePath }])
      .select()
      .single());
  }

  // B) Edit
  if (id) {
    ({ data, error } = await supabase
      .from("cabins")
      .update({ ...newCabinObj, image: imagePath })
      .eq("id", id)
      .select()
      .single());
  }

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be created/edited");
  }

  //2. Upload an image
  if (hasImagePath) return data;

  const { error: storageError } = await supabase.storage
    .from("cabin-images")
    .upload(imageName, newCabinObj.image);

  //3. Delete the cabin if there was an error uploading an image (only for create)
  if (storageError && !id) {
    await supabase.from("cabins").delete().eq("id", data.id);
    console.error(storageError);
    throw new Error(
      "Cabin image could not be uploaded so the cabin was not created"
    );
  }

  return data;
}
